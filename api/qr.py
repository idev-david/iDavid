import json
import math
from http.server import BaseHTTPRequestHandler
from urllib.parse import parse_qs, urlparse

# GF(256) tables with primitive polynomial 0x11D (285)
GF_EXP = [0] * 512
GF_LOG = [0] * 256
_x = 1
for _i in range(255):
    GF_EXP[_i] = _x
    GF_LOG[_x] = _i
    _x <<= 1
    if _x & 0x100:
        _x ^= 0x11D
for _i in range(255, 512):
    GF_EXP[_i] = GF_EXP[_i - 255]


def gf_mul(a: int, b: int) -> int:
    if a == 0 or b == 0:
        return 0
    return GF_EXP[GF_LOG[a] + GF_LOG[b]]


def rs_generator_poly(deg: int) -> list[int]:
    g = [1]
    for i in range(deg):
        nxt = [0] * (len(g) + 1)
        root = GF_EXP[i]
        for j, coef in enumerate(g):
            nxt[j] ^= coef
            nxt[j + 1] ^= gf_mul(coef, root)
        g = nxt
    return g


def rs_remainder(data: list[int], ec_len: int) -> list[int]:
    gen = rs_generator_poly(ec_len)
    res = list(data) + [0] * ec_len
    for i in range(len(data)):
        factor = res[i]
        if factor != 0:
            for j in range(1, len(gen)):
                res[i + j] ^= gf_mul(gen[j], factor)
    return res[len(data) :]


# Version tables (Versions 1..12)
# Each entry: (total_codewords, ec_per_block, g1_blocks, g1_data_cw, g2_blocks, g2_data_cw)
ECC_TABLE: dict[int, dict[str, tuple[int, int, int, int, int, int]]] = {
    1:  {"L": (26, 7, 1, 19, 0, 0),   "M": (26, 10, 1, 16, 0, 0),   "Q": (26, 13, 1, 13, 0, 0),   "H": (26, 17, 1, 9, 0, 0)},
    2:  {"L": (44, 10, 1, 34, 0, 0),  "M": (44, 16, 1, 28, 0, 0),   "Q": (44, 22, 1, 22, 0, 0),   "H": (44, 28, 1, 16, 0, 0)},
    3:  {"L": (70, 15, 1, 55, 0, 0),  "M": (70, 26, 1, 44, 0, 0),   "Q": (70, 18, 2, 17, 0, 0),   "H": (70, 22, 2, 13, 0, 0)},
    4:  {"L": (100, 20, 1, 80, 0, 0), "M": (100, 18, 2, 32, 0, 0),  "Q": (100, 26, 2, 24, 0, 0),  "H": (100, 16, 4, 9, 0, 0)},
    5:  {"L": (134, 26, 1, 108, 0, 0),"M": (134, 24, 2, 43, 0, 0),  "Q": (134, 18, 2, 15, 2, 16), "H": (134, 22, 2, 11, 2, 12)},
    6:  {"L": (172, 18, 2, 68, 0, 0), "M": (172, 16, 4, 27, 0, 0),  "Q": (172, 24, 4, 19, 0, 0),  "H": (172, 28, 4, 15, 0, 0)},
    7:  {"L": (196, 20, 2, 78, 0, 0), "M": (196, 18, 4, 31, 0, 0),  "Q": (196, 18, 2, 14, 4, 15), "H": (196, 26, 4, 13, 1, 14)},
    8:  {"L": (242, 24, 2, 97, 0, 0), "M": (242, 22, 2, 38, 2, 39), "Q": (242, 22, 4, 18, 2, 19), "H": (242, 26, 4, 14, 2, 15)},
    9:  {"L": (292, 30, 2, 116, 0, 0),"M": (292, 22, 3, 36, 2, 37), "Q": (292, 20, 4, 16, 4, 17), "H": (292, 24, 4, 12, 4, 13)},
    10: {"L": (346, 18, 2, 68, 2, 69),"M": (346, 26, 4, 43, 1, 44), "Q": (346, 24, 6, 19, 2, 20), "H": (346, 28, 6, 15, 2, 16)},
    11: {"L": (404, 20, 4, 81, 0, 0), "M": (404, 30, 1, 50, 4, 51), "Q": (404, 28, 4, 22, 4, 23), "H": (404, 24, 3, 12, 8, 13)},
    12: {"L": (466, 24, 2, 92, 2, 93),"M": (466, 22, 6, 36, 2, 37), "Q": (466, 26, 4, 20, 6, 21), "H": (466, 28, 7, 14, 4, 15)},
}

ALIGNMENT_POSITIONS: dict[int, list[int]] = {
    1: [],
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34],
    7: [6, 22, 38],
    8: [6, 24, 42],
    9: [6, 26, 46],
    10: [6, 28, 50],
    11: [6, 30, 54],
    12: [6, 32, 58],
}

REMAINDER_BITS = {1: 0, 2: 7, 3: 7, 4: 7, 5: 7, 6: 7, 7: 0, 8: 0, 9: 0, 10: 0, 11: 0, 12: 0}
ECC_FORMAT_BITS = {"L": 0b01, "M": 0b00, "Q": 0b11, "H": 0b10}


def compute_format_bits(ecc: str, mask_id: int) -> int:
    data = (ECC_FORMAT_BITS[ecc] << 3) | mask_id
    rem = data << 10
    poly = 0b10100110111
    for bit in range(14, 9, -1):
        if rem & (1 << bit):
            rem ^= poly << (bit - 10)
    return ((data << 10) | rem) ^ 0b101010000010010


def compute_version_bits(version: int) -> int:
    rem = version << 12
    poly = 0b1111100100101
    for bit in range(17, 11, -1):
        if rem & (1 << bit):
            rem ^= poly << (bit - 12)
    return (version << 12) | rem


def choose_version(byte_len: int, ecc: str) -> int:
    for ver in range(1, 13):
        _, _, g1b, g1d, g2b, g2d = ECC_TABLE[ver][ecc]
        cap_cw = g1b * g1d + g2b * g2d
        header_bits = 4 + (8 if ver <= 9 else 16)
        needed_bits = header_bits + byte_len * 8
        if needed_bits <= cap_cw * 8:
            return ver
    return 12


def encode_data_codewords(raw_bytes: bytes, version: int, ecc: str) -> list[int]:
    _, ec_per_block, g1b, g1d, g2b, g2d = ECC_TABLE[version][ecc]
    cap_cw = g1b * g1d + g2b * g2d
    count_bits = 8 if version <= 9 else 16
    max_bytes = (cap_cw * 8 - 4 - count_bits) // 8
    payload = raw_bytes[:max_bytes]

    bits: list[int] = []

    def push_bits(val: int, length: int):
        for shift in range(length - 1, -1, -1):
            bits.append((val >> shift) & 1)

    push_bits(0b0100, 4)  # Byte mode
    push_bits(len(payload), count_bits)
    for b in payload:
        push_bits(b, 8)

    total_data_bits = cap_cw * 8
    terminator = min(4, total_data_bits - len(bits))
    push_bits(0, terminator)
    while len(bits) % 8 != 0:
        bits.append(0)

    data_cw = []
    for i in range(0, len(bits), 8):
        byte_val = 0
        for j in range(8):
            byte_val = (byte_val << 1) | bits[i + j]
        data_cw.append(byte_val)

    pad_bytes = [0xEC, 0x11]
    pad_idx = 0
    while len(data_cw) < cap_cw:
        data_cw.append(pad_bytes[pad_idx % 2])
        pad_idx += 1

    # Split into blocks and append RS error correction
    blocks_data: list[list[int]] = []
    blocks_ec: list[list[int]] = []
    cursor = 0
    for count, size in ((g1b, g1d), (g2b, g2d)):
        for _ in range(count):
            blk = data_cw[cursor : cursor + size]
            cursor += size
            blocks_data.append(blk)
            blocks_ec.append(rs_remainder(blk, ec_per_block))

    # Interleave data codewords, then EC codewords
    out: list[int] = []
    max_d = max(len(b) for b in blocks_data)
    for i in range(max_d):
        for blk in blocks_data:
            if i < len(blk):
                out.append(blk[i])
    for i in range(ec_per_block):
        for ec_blk in blocks_ec:
            out.append(ec_blk[i])
    return out


def build_qr_matrix(text: str, ecc: str = "M") -> tuple[list[list[int]], int, str]:
    ecc = ecc.upper() if ecc.upper() in ("L", "M", "Q", "H") else "M"
    raw = text.encode("utf-8")
    version = choose_version(len(raw), ecc)
    size = version * 4 + 17

    codewords = encode_data_codewords(raw, version, ecc)
    bitstream: list[int] = []
    for cw in codewords:
        for shift in range(7, -1, -1):
            bitstream.append((cw >> shift) & 1)
    bitstream.extend([0] * REMAINDER_BITS[version])

    grid = [[0] * size for _ in range(size)]
    is_func = [[False] * size for _ in range(size)]

    def set_func(r: int, c: int, val: int):
        if 0 <= r < size and 0 <= c < size:
            grid[r][c] = val
            is_func[r][c] = True

    def draw_finder(r0: int, c0: int):
        for dr in range(-1, 8):
            for dc in range(-1, 8):
                rr, cc = r0 + dr, c0 + dc
                if not (0 <= rr < size and 0 <= cc < size):
                    continue
                if dr in (-1, 7) or dc in (-1, 7):
                    set_func(rr, cc, 0)
                elif dr in (0, 6) or dc in (0, 6) or (2 <= dr <= 4 and 2 <= dc <= 4):
                    set_func(rr, cc, 1)
                else:
                    set_func(rr, cc, 0)

    draw_finder(0, 0)
    draw_finder(0, size - 7)
    draw_finder(size - 7, 0)

    # Timing patterns
    for i in range(8, size - 8):
        val = 1 if i % 2 == 0 else 0
        set_func(6, i, val)
        set_func(i, 6, val)

    # Alignment patterns
    centers = ALIGNMENT_POSITIONS[version]
    for r_c in centers:
        for c_c in centers:
            if (r_c == 6 and c_c == 6) or (r_c == 6 and c_c == size - 7) or (r_c == size - 7 and c_c == 6):
                continue
            for dr in range(-2, 3):
                for dc in range(-2, 3):
                    val = 1 if (abs(dr) == 2 or abs(dc) == 2 or (dr == 0 and dc == 0)) else 0
                    set_func(r_c + dr, c_c + dc, val)

    # Dark module
    set_func(4 * version + 9, 8, 1)

    # Reserve format info modules
    for i in range(9):
        if i != 6:
            set_func(8, i, 0)
            set_func(i, 8, 0)
    for i in range(8):
        set_func(8, size - 1 - i, 0)
    for i in range(7):
        set_func(size - 1 - i, 8, 0)

    # Reserve & place version info for version >= 7
    if version >= 7:
        vbits = compute_version_bits(version)
        for i in range(18):
            bit = (vbits >> i) & 1
            a = size - 11 + (i % 3)
            b = i // 3
            set_func(a, b, bit)
            set_func(b, a, bit)

    # Zigzag data bit placement
    bit_idx = 0
    col = size - 1
    upward = True
    while col > 0:
        if col == 6:
            col -= 1
        rows = range(size - 1, -1, -1) if upward else range(size)
        for row in rows:
            for dc in (0, -1):
                c = col + dc
                if not is_func[row][c]:
                    grid[row][c] = bitstream[bit_idx] if bit_idx < len(bitstream) else 0
                    bit_idx += 1
        upward = not upward
        col -= 2

    def mask_cond(m: int, r: int, c: int) -> bool:
        if m == 0: return (r + c) % 2 == 0
        if m == 1: return r % 2 == 0
        if m == 2: return c % 3 == 0
        if m == 3: return (r + c) % 3 == 0
        if m == 4: return ((r // 2) + (c // 3)) % 2 == 0
        if m == 5: return ((r * c) % 2) + ((r * c) % 3) == 0
        if m == 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 == 0
        return (((r + c) % 2) + ((r * c) % 3)) % 2 == 0

    def apply_format(mat: list[list[int]], mask_id: int):
        fbits = compute_format_bits(ecc, mask_id)
        for i in range(15):
            bit = (fbits >> i) & 1
            # Top-left: bit 0 at (0, 8) -> bit 5 at (5, 8), bit 6 at (7, 8), bit 7 at (8, 8), bit 8 at (8, 7), bit 9..14 at (8, 5..0)
            if i < 6:
                mat[i][8] = bit
            elif i < 8:
                mat[i + 1][8] = bit
            elif i == 8:
                mat[8][7] = bit
            else:
                mat[8][14 - i] = bit

            # Top-right & bottom-left: bit 0..7 at (8, size-1 .. size-8), bit 8..14 at (size-7 .. size-1, 8)
            if i < 8:
                mat[8][size - 1 - i] = bit
            else:
                mat[size - 15 + i][8] = bit

    def penalty(mat: list[list[int]]) -> int:
        score = 0
        # Rule 1: 5+ consecutive same color in row/col
        for r in range(size):
            run = 1
            for c in range(1, size):
                if mat[r][c] == mat[r][c - 1]:
                    run += 1
                else:
                    if run >= 5:
                        score += 3 + (run - 5)
                    run = 1
            if run >= 5:
                score += 3 + (run - 5)
        for c in range(size):
            run = 1
            for r in range(1, size):
                if mat[r][c] == mat[r - 1][c]:
                    run += 1
                else:
                    if run >= 5:
                        score += 3 + (run - 5)
                    run = 1
            if run >= 5:
                score += 3 + (run - 5)
        # Rule 2: 2x2 blocks
        for r in range(size - 1):
            for c in range(size - 1):
                s = mat[r][c] + mat[r][c + 1] + mat[r + 1][c] + mat[r + 1][c + 1]
                if s in (0, 4):
                    score += 3
        # Rule 3: finder-like 1:1:3:1:1 patterns
        p1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0]
        p2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1]
        for r in range(size):
            row = mat[r]
            for c in range(size - 10):
                seg = row[c : c + 11]
                if seg == p1 or seg == p2:
                    score += 40
        for c in range(size):
            for r in range(size - 10):
                seg = [mat[r + k][c] for k in range(11)]
                if seg == p1 or seg == p2:
                    score += 40
        # Rule 4: dark ratio balance
        dark = sum(sum(row) for row in mat)
        pct = (dark * 100) / (size * size)
        k5 = min(abs(math.floor(pct / 5) * 5 - 50), abs(math.ceil(pct / 5) * 5 - 50)) // 5
        score += int(k5) * 10
        return score

    best_mat = grid
    best_score = 10**9
    for m_id in range(8):
        cand = [
            [
                (grid[r][c] ^ 1) if (not is_func[r][c] and mask_cond(m_id, r, c)) else grid[r][c]
                for c in range(size)
            ]
            for r in range(size)
        ]
        apply_format(cand, m_id)
        sc = penalty(cand)
        if sc < best_score:
            best_score = sc
            best_mat = cand

    return best_mat, version, ecc


def is_finder_cell(r: int, c: int, size: int) -> bool:
    return (r < 7 and c < 7) or (r < 7 and c >= size - 7) or (r >= size - 7 and c < 7)


def render_svg(
    matrix: list[list[int]],
    fg: str = "#111318",
    fg2: str = "",
    bg: str = "#ffffff",
    dot_style: str = "rounded",
    eye_style: str = "rounded",
    margin: int = 3,
) -> str:
    n = len(matrix)
    total = n + margin * 2
    use_grad = bool(fg2 and fg2 != fg)
    fill_attr = 'url(#qrGrad)' if use_grad else fg

    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {total} {total}" shape-rendering="geometricPrecision">'
    ]
    if use_grad:
        parts.append(
            f'<defs><linearGradient id="qrGrad" x1="0%" y1="0%" x2="100%" y2="100%">'
            f'<stop offset="0%" stop-color="{fg}"/><stop offset="100%" stop-color="{fg2}"/>'
            f"</linearGradient></defs>"
        )
    if bg and bg.lower() != "transparent":
        parts.append(f'<rect width="{total}" height="{total}" fill="{bg}"/>')

    # Data modules (excluding finder regions)
    for r in range(n):
        for c in range(n):
            if matrix[r][c] != 1 or is_finder_cell(r, c, n):
                continue
            x = c + margin
            y = r + margin
            if dot_style == "dots":
                parts.append(f'<circle cx="{x + 0.5}" cy="{y + 0.5}" r="0.41" fill="{fill_attr}"/>')
            elif dot_style == "rounded":
                parts.append(f'<rect x="{x + 0.06}" y="{y + 0.06}" width="0.88" height="0.88" rx="0.28" fill="{fill_attr}"/>')
            elif dot_style == "classy":
                parts.append(f'<rect x="{x + 0.04}" y="{y + 0.04}" width="0.92" height="0.92" rx="0.42" fill="{fill_attr}"/>')
            else:
                parts.append(f'<rect x="{x}" y="{y}" width="1.01" height="1.01" fill="{fill_attr}"/>')

    # Finder eyes (top-left, top-right, bottom-left)
    eye_origins = [(0, 0), (0, n - 7), (n - 7, 0)]
    for er, ec in eye_origins:
        x = ec + margin
        y = er + margin
        outer_rx = "0" if eye_style == "square" else ("3.5" if eye_style == "dot" else "1.8")
        inner_rx = "0" if eye_style == "square" else ("1.5" if eye_style == "dot" else "0.85")
        parts.append(
            f'<rect x="{x + 0.5}" y="{y + 0.5}" width="6" height="6" rx="{outer_rx}" '
            f'fill="none" stroke="{fill_attr}" stroke-width="1"/>'
        )
        parts.append(
            f'<rect x="{x + 2}" y="{y + 2}" width="3" height="3" rx="{inner_rx}" fill="{fill_attr}"/>'
        )

    parts.append("</svg>")
    return "".join(parts)


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)
        text = params.get("text", ["https://idavid.dev"])[0]
        ecc = params.get("ecc", ["M"])[0]
        matrix, version, used_ecc = build_qr_matrix(text, ecc)
        svg = render_svg(matrix)
        if params.get("format", [""])[0] == "svg":
            data = svg.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "image/svg+xml")
            self.send_header("Content-Disposition", 'attachment; filename="qr-code.svg"')
            self.end_headers()
            self.wfile.write(data)
            return

        payload = {
            "engine": "python-qr-iso18004",
            "version": version,
            "size": len(matrix),
            "ecc": used_ecc,
            "matrix": matrix,
            "svg": svg,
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

        text = str(body.get("text", "https://idavid.dev"))
        ecc = str(body.get("ecc", "M"))
        fg = str(body.get("fg", "#111318"))
        fg2 = str(body.get("fg2", ""))
        bg = str(body.get("bg", "#ffffff"))
        dot_style = str(body.get("dotStyle", "rounded"))
        eye_style = str(body.get("eyeStyle", "rounded"))
        margin = max(0, min(6, int(body.get("margin", 3))))

        matrix, version, used_ecc = build_qr_matrix(text, ecc)
        svg = render_svg(matrix, fg=fg, fg2=fg2, bg=bg, dot_style=dot_style, eye_style=eye_style, margin=margin)

        if params.get("format", [""])[0] == "svg" or body.get("format") == "svg":
            data = svg.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "image/svg+xml")
            self.send_header("Content-Disposition", 'attachment; filename="qr-studio.svg"')
            self.end_headers()
            self.wfile.write(data)
            return

        payload = {
            "engine": "python-qr-iso18004",
            "version": version,
            "size": len(matrix),
            "ecc": used_ecc,
            "matrix": matrix,
            "svg": svg,
        }
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(payload).encode("utf-8"))
