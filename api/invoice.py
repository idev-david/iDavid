import json
import zlib
from decimal import Decimal, ROUND_HALF_UP
from http.server import BaseHTTPRequestHandler
from urllib.parse import parse_qs, urlparse

CURRENCIES = {
    "USD": "$",
    "EUR": "€",
    "GBP": "£",
    "NGN": "₦",
    "CAD": "C$",
}

SAMPLE_PRESETS = [
    {
        "id": "dev-sprint",
        "name": "Software Engineering Sprint",
        "number": "INV-2026-014",
        "from": "David Alatise Studio\n14 Admiralty Way, Lekki Phase 1\nhello@idavid.dev",
        "billTo": "Northfield Commerce Ltd.\n220 Mercer Street, Suite 4B\nNew York, NY 10012",
        "shipTo": "",
        "date": "2026-12-24",
        "paymentTerms": "Net 14",
        "dueDate": "2027-01-07",
        "poNumber": "PO-8841",
        "currency": "USD",
        "taxRate": 7.5,
        "taxMode": "percent",
        "discountRate": 0,
        "discountMode": "percent",
        "shipping": 0,
        "amountPaid": 1200,
        "notes": "Thank you for your business. Wire reference: INV-2026-014.",
        "terms": "Payment due within 14 days of issue. Late balances incur 1.5% monthly fee.",
        "items": [
            {"description": "Full-stack React & Python API Architecture", "quantity": 24, "rate": 125},
            {"description": "3D WebGL Interactive Product Showcase", "quantity": 12, "rate": 140},
            {"description": "Automated Playwright QA & CI Pipeline", "quantity": 6, "rate": 95},
        ],
    },
    {
        "id": "design-retainer",
        "name": "Product Design Retainer",
        "number": "INV-2026-015",
        "from": "iDavid Product Studio\nhello@idavid.dev",
        "billTo": "Oakridge Academy\nVictoria Island, Lagos",
        "shipTo": "Main Admin Wing",
        "date": "2026-12-24",
        "paymentTerms": "Due on Receipt",
        "dueDate": "2026-12-24",
        "poNumber": "OAK-409",
        "currency": "NGN",
        "taxRate": 7.5,
        "taxMode": "percent",
        "discountRate": 5,
        "discountMode": "percent",
        "shipping": 0,
        "amountPaid": 0,
        "notes": "Includes Q1 portal UI kit and academic analytics views.",
        "terms": "Payable via bank transfer within 7 business days.",
        "items": [
            {"description": "Academic Portal UI/UX Redesign", "quantity": 1, "rate": 850000},
            {"description": "Python Results & Advisor API Integration", "quantity": 1, "rate": 420000},
        ],
    },
]


def dec(val) -> Decimal:
    try:
        return Decimal(str(val or 0))
    except Exception:
        return Decimal("0")


def money_round(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def compute_invoice(payload: dict) -> dict:
    currency_code = str(payload.get("currency", "USD")).upper()
    symbol = CURRENCIES.get(currency_code, "$")

    raw_items = payload.get("items") or []
    computed_items = []
    subtotal = Decimal("0")

    for item in raw_items:
        qty = max(Decimal("0"), dec(item.get("quantity", 0)))
        rate = max(Decimal("0"), dec(item.get("rate", 0)))
        amount = money_round(qty * rate)
        subtotal += amount
        computed_items.append({
            "description": str(item.get("description", "")).strip() or "Line item",
            "quantity": float(qty),
            "rate": float(rate),
            "amount": float(amount),
        })

    subtotal = money_round(subtotal)

    discount_rate = max(Decimal("0"), dec(payload.get("discountRate", 0)))
    discount_mode = payload.get("discountMode", "percent")
    if discount_mode == "percent":
        discount_amt = money_round(subtotal * (discount_rate / Decimal("100")))
    else:
        discount_amt = money_round(min(subtotal, discount_rate))

    taxable_base = max(Decimal("0"), subtotal - discount_amt)

    tax_rate = max(Decimal("0"), dec(payload.get("taxRate", 0)))
    tax_mode = payload.get("taxMode", "percent")
    if tax_mode == "percent":
        tax_amt = money_round(taxable_base * (tax_rate / Decimal("100")))
    else:
        tax_amt = money_round(tax_rate)

    shipping_amt = money_round(max(Decimal("0"), dec(payload.get("shipping", 0))))
    total = money_round(taxable_base + tax_amt + shipping_amt)
    amount_paid = money_round(max(Decimal("0"), dec(payload.get("amountPaid", 0))))
    balance_due = money_round(max(Decimal("0"), total - amount_paid))

    status = "Paid" if total > 0 and balance_due == 0 else ("Partial" if amount_paid > 0 and balance_due > 0 else "Balance Due")

    return {
        "engine": "python-invoice-decimal",
        "currency": currency_code,
        "symbol": symbol,
        "items": computed_items,
        "subtotal": float(subtotal),
        "discountAmount": float(discount_amt),
        "taxAmount": float(tax_amt),
        "shippingAmount": float(shipping_amt),
        "total": float(total),
        "amountPaid": float(amount_paid),
        "balanceDue": float(balance_due),
        "status": status,
    }


def pdf_escape(text: str) -> str:
    # Normalize non-ASCII currency glyphs for standard Helvetica WinAnsi PDF encoding
    safe = (
        text.replace("₦", "NGN ")
        .replace("€", "EUR ")
        .replace("£", "GBP ")
        .replace("\\", "\\\\")
        .replace("(", "\\(")
        .replace(")", "\\)")
    )
    return safe.encode("latin-1", "replace").decode("latin-1")


def hex_to_rgb(hex_color: str):
    h = hex_color.lstrip("#")
    if len(h) != 6:
        return (0.06, 0.09, 0.16)
    return tuple(round(int(h[i : i + 2], 16) / 255.0, 3) for i in (0, 2, 4))


def fmt_money(val: float, currency: str) -> str:
    sym = {"USD": "$", "CAD": "C$", "EUR": "EUR ", "GBP": "GBP ", "NGN": "NGN "}.get(currency, "$")
    return f"{sym}{val:,.2f}"


def build_pdf(payload: dict, calc: dict) -> bytes:
    """Builds a clean, vector-crisp US Letter PDF (612 x 792 pt) using Python stdlib only."""
    W, H = 612, 792
    margin = 44
    accent_r, accent_g, accent_b = hex_to_rgb(str(payload.get("accentColor", "#0f172a")))
    currency = calc["currency"]

    cmds = []

    def add_text(x: float, y: float, text: str, font="F1", size=10, color=(0.12, 0.15, 0.22)):
        cmds.append(f"BT /{font} {size} Tf {color[0]} {color[1]} {color[2]} rg 1 0 0 1 {x:.1f} {y:.1f} Tm ({pdf_escape(text)}) Tj ET")

    def add_right_text(x_right: float, y: float, text: str, font="F1", size=10, color=(0.12, 0.15, 0.22)):
        est_w = len(pdf_escape(text)) * size * 0.50
        add_text(x_right - est_w, y, text, font=font, size=size, color=color)

    def add_rect(x: float, y: float, w: float, h: float, fill=(0.95, 0.96, 0.98)):
        cmds.append(f"{fill[0]} {fill[1]} {fill[2]} rg {x:.1f} {y:.1f} {w:.1f} {h:.1f} re f")

    def add_line(x1: float, y1: float, x2: float, y2: float, color=(0.88, 0.90, 0.93)):
        cmds.append(f"0.7 w {color[0]} {color[1]} {color[2]} RG {x1:.1f} {y1:.1f} m {x2:.1f} {y2:.1f} l S")

    # Header
    header_style = str(payload.get("headerStyle", "classic")).lower()
    doc_title = str(payload.get("title", "INVOICE")).strip() or "INVOICE"
    from_lines = [ln.strip() for ln in str(payload.get("from", "")).splitlines() if ln.strip()]
    sender_name = from_lines[0] if from_lines else "Invoice Sender"
    inv_num = str(payload.get("number", "1")).strip() or "1"

    if header_style == "banner":
        add_rect(0, H - 118, W, 118, fill=(accent_r, accent_g, accent_b))
        add_text(margin, H - 56, sender_name, font="F2", size=16, color=(1, 1, 1))
        for i, ln in enumerate(from_lines[1:4]):
            add_text(margin, H - 74 - i * 13, ln, font="F1", size=9.5, color=(0.86, 0.90, 0.96))
        add_right_text(W - margin, H - 56, doc_title, font="F2", size=24, color=(1, 1, 1))
        add_right_text(W - margin, H - 78, f"# {inv_num}", font="F1", size=11, color=(0.86, 0.90, 0.96))
    elif header_style == "centered":
        mid_x = W / 2
        est_t = len(pdf_escape(doc_title)) * 22 * 0.50
        add_text(mid_x - est_t / 2, H - 54, doc_title, font="F2", size=22, color=(accent_r, accent_g, accent_b))
        est_s = len(pdf_escape(sender_name)) * 12 * 0.50
        add_text(mid_x - est_s / 2, H - 74, sender_name, font="F2", size=12, color=(0.15, 0.19, 0.27))
        num_txt = f"# {inv_num}"
        est_n = len(pdf_escape(num_txt)) * 10 * 0.50
        add_text(mid_x - est_n / 2, H - 91, num_txt, font="F1", size=10, color=(0.40, 0.45, 0.53))
        add_line(margin, H - 126, W - margin, H - 126, color=(accent_r, accent_g, accent_b))
        add_line(margin, H - 130, W - margin, H - 130)
    elif header_style == "stripe":
        add_rect(0, H - 10, W, 10, fill=(accent_r, accent_g, accent_b))
        add_rect(margin, H - 116, W - margin * 2, 92, fill=(0.97, 0.98, 0.99))
        add_text(margin + 14, H - 56, doc_title, font="F2", size=23, color=(accent_r, accent_g, accent_b))
        add_text(margin + 14, H - 76, f"# {inv_num}", font="F1", size=10.5, color=(0.35, 0.40, 0.48))
        add_right_text(W - margin - 14, H - 52, sender_name, font="F2", size=13, color=(0.08, 0.11, 0.18))
        for i, ln in enumerate(from_lines[1:3]):
            add_right_text(W - margin - 14, H - 68 - i * 12, ln, font="F1", size=9, color=(0.40, 0.45, 0.53))
        add_line(margin, H - 130, W - margin, H - 130)
    else:
        add_text(margin, H - 64, sender_name, font="F2", size=16, color=(0.06, 0.09, 0.16))
        for i, ln in enumerate(from_lines[1:4]):
            add_text(margin, H - 82 - i * 13, ln, font="F1", size=9.5, color=(0.40, 0.45, 0.53))
        add_right_text(W - margin, H - 62, doc_title, font="F2", size=24, color=(accent_r, accent_g, accent_b))
        add_right_text(W - margin, H - 82, f"# {inv_num}", font="F1", size=11, color=(0.35, 0.40, 0.48))
        add_line(margin, H - 130, W - margin, H - 130)

    # Bill To / Ship To & Meta Grid
    y_party = H - 154
    add_text(margin, y_party, "BILL TO", font="F2", size=8.5, color=(0.45, 0.50, 0.58))
    bill_lines = [ln.strip() for ln in str(payload.get("billTo", "")).splitlines() if ln.strip()] or ["—"]
    for i, ln in enumerate(bill_lines[:4]):
        add_text(margin, y_party - 15 - i * 13, ln, font="F2" if i == 0 else "F1", size=10 if i == 0 else 9.5)

    ship_lines = [ln.strip() for ln in str(payload.get("shipTo", "")).splitlines() if ln.strip()]
    if ship_lines:
        add_text(margin + 175, y_party, "SHIP TO", font="F2", size=8.5, color=(0.45, 0.50, 0.58))
        for i, ln in enumerate(ship_lines[:4]):
            add_text(margin + 175, y_party - 15 - i * 13, ln, font="F1", size=9.5)

    meta_pairs = [
        ("Date", str(payload.get("date", "") or "—")),
        ("Payment Terms", str(payload.get("paymentTerms", "") or "—")),
        ("Due Date", str(payload.get("dueDate", "") or "—")),
        ("PO Number", str(payload.get("poNumber", "") or "—")),
    ]
    for i, (lbl, val) in enumerate(meta_pairs):
        my = y_party - i * 16
        add_text(W - margin - 185, my, lbl, font="F1", size=9.5, color=(0.45, 0.50, 0.58))
        add_right_text(W - margin, my, val, font="F2", size=9.5, color=(0.08, 0.11, 0.18))

    # Table Header Bar
    table_y = H - 245
    add_rect(margin, table_y, W - margin * 2, 24, fill=(accent_r, accent_g, accent_b))
    add_text(margin + 10, table_y + 8, "Item", font="F2", size=9.5, color=(1, 1, 1))
    add_right_text(W - margin - 175, table_y + 8, "Quantity", font="F2", size=9.5, color=(1, 1, 1))
    add_right_text(W - margin - 95, table_y + 8, "Rate", font="F2", size=9.5, color=(1, 1, 1))
    add_right_text(W - margin - 10, table_y + 8, "Amount", font="F2", size=9.5, color=(1, 1, 1))

    # Rows
    row_y = table_y - 22
    for idx, item in enumerate(calc["items"][:14]):
        if idx % 2 == 1:
            add_rect(margin, row_y - 5, W - margin * 2, 20, fill=(0.975, 0.98, 0.99))
        desc = item["description"][:58]
        qty_str = f"{item['quantity']:g}"
        add_text(margin + 10, row_y + 2, desc, font="F1", size=9.5)
        add_right_text(W - margin - 175, row_y + 2, qty_str, font="F1", size=9.5)
        add_right_text(W - margin - 95, row_y + 2, fmt_money(item["rate"], currency), font="F1", size=9.5)
        add_right_text(W - margin - 10, row_y + 2, fmt_money(item["amount"], currency), font="F2", size=9.5)
        add_line(margin, row_y - 5, W - margin, row_y - 5, color=(0.92, 0.93, 0.95))
        row_y -= 22

    # Summary Block
    sum_y = min(row_y - 20, 275)
    summary_rows = [("Subtotal", fmt_money(calc["subtotal"], currency), False)]
    if calc["discountAmount"] > 0:
        summary_rows.append(("Discount", f"-{fmt_money(calc['discountAmount'], currency)}", False))
    if calc["taxAmount"] > 0:
        summary_rows.append(("Tax", fmt_money(calc["taxAmount"], currency), False))
    if calc["shippingAmount"] > 0:
        summary_rows.append(("Shipping", fmt_money(calc["shippingAmount"], currency), False))

    for i, (lbl, val, bold) in enumerate(summary_rows):
        sy = sum_y - i * 18
        add_text(W - margin - 195, sy, lbl, font="F1", size=9.5, color=(0.40, 0.45, 0.53))
        add_right_text(W - margin, sy, val, font="F2" if bold else "F1", size=9.5)

    tot_y = sum_y - len(summary_rows) * 18 - 8
    add_line(W - margin - 195, tot_y + 13, W - margin, tot_y + 13)
    add_text(W - margin - 195, tot_y, "Total", font="F2", size=11)
    add_right_text(W - margin, tot_y, fmt_money(calc["total"], currency), font="F2", size=11)

    add_text(W - margin - 195, tot_y - 18, "Amount Paid", font="F1", size=9.5, color=(0.40, 0.45, 0.53))
    add_right_text(W - margin, tot_y - 18, fmt_money(calc["amountPaid"], currency), font="F1", size=9.5)

    add_rect(W - margin - 202, tot_y - 46, 202, 22, fill=(0.94, 0.96, 0.99))
    add_text(W - margin - 195, tot_y - 39, "Balance Due", font="F2", size=10.5, color=(accent_r, accent_g, accent_b))
    add_right_text(W - margin - 6, tot_y - 39, fmt_money(calc["balanceDue"], currency), font="F2", size=11, color=(accent_r, accent_g, accent_b))

    # Notes & Terms
    notes = str(payload.get("notes", "")).strip()
    terms = str(payload.get("terms", "")).strip()
    if notes:
        add_text(margin, sum_y, "NOTES", font="F2", size=8.5, color=(0.45, 0.50, 0.58))
        for i, ln in enumerate(notes.splitlines()[:3]):
            add_text(margin, sum_y - 14 - i * 12, ln[:62], font="F1", size=9, color=(0.30, 0.35, 0.42))
    if terms:
        ty = sum_y - 62
        add_text(margin, ty, "TERMS & CONDITIONS", font="F2", size=8.5, color=(0.45, 0.50, 0.58))
        for i, ln in enumerate(terms.splitlines()[:3]):
            add_text(margin, ty - 14 - i * 12, ln[:62], font="F1", size=9, color=(0.30, 0.35, 0.42))

    add_text(margin, 32, "Generated with Python Invoice Engine · Decimal-precise PDF", font="F1", size=8, color=(0.55, 0.60, 0.68))

    stream_bytes = "\n".join(cmds).encode("latin-1")
    compressed = zlib.compress(stream_bytes)

    objects = [
        b"1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
        b"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
        f"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 {W} {H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj\n".encode("ascii"),
        b"4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
        b"5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n",
        f"6 0 obj << /Length {len(compressed)} /Filter /FlateDecode >>\nstream\n".encode("ascii")
        + compressed
        + b"\nendstream\nendobj\n",
    ]

    pdf = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = []
    for obj in objects:
        offsets.append(len(pdf))
        pdf.extend(obj)

    xref_pos = len(pdf)
    pdf.extend(f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n".encode("ascii"))
    for off in offsets:
        pdf.extend(f"{off:010d} 00000 n \n".encode("ascii"))
    pdf.extend(
        f"trailer << /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode("ascii")
    )
    return bytes(pdf)


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        payload = {
            "engine": "python-invoice",
            "currencies": CURRENCIES,
            "presets": SAMPLE_PRESETS,
        }
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(payload).encode("utf-8"))

    def do_POST(self):
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)
        length = int(self.headers.get("Content-Length", "0") or 0)
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            body = json.loads(raw.decode("utf-8"))
        except Exception:
            body = {}

        calc = compute_invoice(body)
        want_pdf = params.get("format", [""])[0] == "pdf" or body.get("format") == "pdf"

        if want_pdf:
            pdf_bytes = build_pdf(body, calc)
            inv_num = str(body.get("number", "1")).strip() or "1"
            safe_name = "".join(c for c in inv_num if c.isalnum() or c in "-_") or "1"
            self.send_response(200)
            self.send_header("Content-Type", "application/pdf")
            self.send_header("Content-Disposition", f'attachment; filename="invoice-{safe_name}.pdf"')
            self.send_header("Content-Length", str(len(pdf_bytes)))
            self.end_headers()
            self.wfile.write(pdf_bytes)
            return

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(calc).encode("utf-8"))
