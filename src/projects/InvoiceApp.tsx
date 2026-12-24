import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import './invoice.css'

type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'NGN' | 'CAD'
type ValueMode = 'percent' | 'flat'
type HeaderStyle = 'classic' | 'banner' | 'centered' | 'stripe'

interface LineItem {
  id: string
  description: string
  quantity: number
  rate: number
}

interface InvoiceData {
  title: string
  headerStyle: HeaderStyle
  number: string
  logoDataUrl: string
  from: string
  billTo: string
  shipTo: string
  date: string
  paymentTerms: string
  dueDate: string
  poNumber: string
  currency: CurrencyCode
  items: LineItem[]
  notes: string
  terms: string
  taxRate: number
  taxMode: ValueMode
  showDiscount: boolean
  discountRate: number
  discountMode: ValueMode
  showShipping: boolean
  shipping: number
  amountPaid: number
  accentColor: string
}

interface SavedDraft {
  id: string
  savedAt: string
  label: string
  totalLabel: string
  data: InvoiceData
}

const CURRENCIES: Record<CurrencyCode, { symbol: string; label: string }> = {
  USD: { symbol: '$', label: 'USD ($)' },
  EUR: { symbol: '€', label: 'EUR (€)' },
  GBP: { symbol: '£', label: 'GBP (£)' },
  NGN: { symbol: '₦', label: 'NGN (₦)' },
  CAD: { symbol: 'C$', label: 'CAD (C$)' },
}

const ACCENT_SWATCHES = [
  { color: '#0f172a', name: 'Midnight Navy' },
  { color: '#2d4ef5', name: 'Oxford Indigo' },
  { color: '#0e9f6e', name: 'Emerald' },
  { color: '#374151', name: 'Graphite' },
]

const HEADER_DESIGNS: Array<{ id: HeaderStyle; label: string; desc: string }> = [
  { id: 'classic', label: 'Classic', desc: 'Logo left · Title right' },
  { id: 'banner', label: 'Banner', desc: 'Full-width solid bar' },
  { id: 'centered', label: 'Centered', desc: 'Editorial symmetry' },
  { id: 'stripe', label: 'Stripe', desc: 'Top bar & soft tint' },
]

function makeBlankInvoice(): InvoiceData {
  return {
    title: 'INVOICE',
    headerStyle: 'classic',
    number: '2',
    logoDataUrl: '',
    from: '',
    billTo: '',
    shipTo: '',
    date: '',
    paymentTerms: '',
    dueDate: '',
    poNumber: '',
    currency: 'USD',
    items: [
      { id: 'item-1', description: '', quantity: 1, rate: 0 },
    ],
    notes: '',
    terms: '',
    taxRate: 0,
    taxMode: 'percent',
    showDiscount: false,
    discountRate: 0,
    discountMode: 'percent',
    showShipping: false,
    shipping: 0,
    amountPaid: 0,
    accentColor: '#0f172a',
  }
}

const PRESET_TEMPLATES: Array<{ id: string; label: string; data: InvoiceData }> = [
  {
    id: 'blank',
    label: 'Blank Sheet',
    data: makeBlankInvoice(),
  },
  {
    id: 'dev-sprint',
    label: 'Engineering Sprint',
    data: {
      title: 'INVOICE',
      headerStyle: 'classic',
      number: 'INV-2026-014',
      logoDataUrl: '',
      from: 'David Alatise Studio\n14 Admiralty Way, Lekki Phase 1\nhello@idavid.dev',
      billTo: 'Northfield Commerce Ltd.\n220 Mercer Street, Suite 4B\nNew York, NY 10012',
      shipTo: '',
      date: '2026-12-24',
      paymentTerms: 'Net 14',
      dueDate: '2027-01-07',
      poNumber: 'PO-8841',
      currency: 'USD',
      items: [
        { id: 'i1', description: 'Full-stack React & Python API Architecture', quantity: 24, rate: 125 },
        { id: 'i2', description: '3D WebGL Interactive Product Showcase', quantity: 12, rate: 140 },
        { id: 'i3', description: 'Automated Playwright QA & CI Pipeline', quantity: 6, rate: 95 },
      ],
      notes: 'Thank you for your business. Wire reference: INV-2026-014.',
      terms: 'Payment due within 14 days of issue. Late balances incur 1.5% monthly fee.',
      taxRate: 7.5,
      taxMode: 'percent',
      showDiscount: false,
      discountRate: 0,
      discountMode: 'percent',
      showShipping: false,
      shipping: 0,
      amountPaid: 1200,
      accentColor: '#0f172a',
    },
  },
  {
    id: 'design-retainer',
    label: 'Design Retainer',
    data: {
      title: 'INVOICE',
      headerStyle: 'banner',
      number: 'INV-2026-015',
      logoDataUrl: '',
      from: 'iDavid Product Studio\nhello@idavid.dev',
      billTo: 'Oakridge Academy\nVictoria Island, Lagos',
      shipTo: 'Main Admin Wing',
      date: '2026-12-24',
      paymentTerms: 'Due on Receipt',
      dueDate: '2026-12-24',
      poNumber: 'OAK-409',
      currency: 'NGN',
      items: [
        { id: 'd1', description: 'Academic Portal UI/UX Redesign', quantity: 1, rate: 850000 },
        { id: 'd2', description: 'Python Results & Advisor API Integration', quantity: 1, rate: 420000 },
      ],
      notes: 'Includes Q1 portal UI kit and academic analytics views.',
      terms: 'Payable via bank transfer within 7 business days.',
      taxRate: 7.5,
      taxMode: 'percent',
      showDiscount: true,
      discountRate: 5,
      discountMode: 'percent',
      showShipping: false,
      shipping: 0,
      amountPaid: 0,
      accentColor: '#2d4ef5',
    },
  },
]

function formatMoney(amount: number, currency: CurrencyCode): string {
  const sym = CURRENCIES[currency].symbol
  return `${sym}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export default function InvoiceApp() {
  const [invoice, setInvoice] = useState<InvoiceData>(() => makeBlankInvoice())
  const [pythonEngineState, setPythonEngineState] = useState<'local' | 'python'>('local')
  const [downloadingPdf, setDownloadingPdf] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [drafts, setDrafts] = useState<SavedDraft[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const raw = window.localStorage.getItem('idavid-invoice-drafts')
      return raw ? (JSON.parse(raw) as SavedDraft[]) : []
    } catch {
      return []
    }
  })

  const logoInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    document.title = 'Invoice Generator — Python PDF Studio'
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const totals = useMemo(() => {
    const subtotal = invoice.items.reduce(
      (sum, item) => sum + Math.max(0, item.quantity) * Math.max(0, item.rate),
      0,
    )
    const discountAmount = invoice.showDiscount
      ? invoice.discountMode === 'percent'
        ? subtotal * (Math.max(0, invoice.discountRate) / 100)
        : Math.min(subtotal, Math.max(0, invoice.discountRate))
      : 0

    const taxable = Math.max(0, subtotal - discountAmount)
    const taxAmount =
      invoice.taxMode === 'percent'
        ? taxable * (Math.max(0, invoice.taxRate) / 100)
        : Math.max(0, invoice.taxRate)

    const shippingAmount = invoice.showShipping ? Math.max(0, invoice.shipping) : 0
    const total = taxable + taxAmount + shippingAmount
    const balanceDue = Math.max(0, total - Math.max(0, invoice.amountPaid))

    return {
      subtotal,
      discountAmount,
      taxAmount,
      shippingAmount,
      total,
      balanceDue,
    }
  }, [invoice])

  // Ping Python backend for precision verification when running on Vercel / Python dev
  useEffect(() => {
    let active = true
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      fetch('/api/invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          ...invoice,
          discountRate: invoice.showDiscount ? invoice.discountRate : 0,
          shipping: invoice.showShipping ? invoice.shipping : 0,
        }),
      })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error('local'))))
        .then((data: { engine?: string }) => {
          if (active && data.engine) setPythonEngineState('python')
        })
        .catch(() => {
          if (active) setPythonEngineState('local')
        })
    }, 220)

    return () => {
      active = false
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [invoice])

  const currencySym = CURRENCIES[invoice.currency].symbol

  const updateField = <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => {
    setInvoice((prev) => ({ ...prev, [key]: value }))
  }

  const updateItem = (id: string, patch: Partial<LineItem>) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }))
  }

  const addLineItem = () => {
    setInvoice((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          description: '',
          quantity: 1,
          rate: 0,
        },
      ],
    }))
  }

  const removeLineItem = (id: string) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.length > 1 ? prev.items.filter((i) => i.id !== id) : prev.items,
    }))
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('logoDataUrl', reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleDownloadPythonPdf = async () => {
    setDownloadingPdf(true)
    try {
      const res = await fetch('/api/invoice?format=pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...invoice,
          discountRate: invoice.showDiscount ? invoice.discountRate : 0,
          shipping: invoice.showShipping ? invoice.shipping : 0,
        }),
      })
      const ct = res.headers.get('content-type') || ''
      if (!res.ok || !ct.includes('application/pdf')) {
        throw new Error('fallback-print')
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `invoice-${invoice.number || 'draft'}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      setToast('PDF generated by Python backend')
    } catch {
      setToast('Opening print dialog to save PDF')
      window.setTimeout(() => window.print(), 140)
    } finally {
      setDownloadingPdf(false)
    }
  }

  const handleSaveDraft = () => {
    const firstBillLine = invoice.billTo.split('\n')[0]?.trim()
    const entry: SavedDraft = {
      id: `draft-${Date.now()}`,
      savedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      label: `#${invoice.number || 'Draft'} · ${firstBillLine || 'Untitled client'}`,
      totalLabel: formatMoney(totals.total, invoice.currency),
      data: invoice,
    }
    const next = [entry, ...drafts].slice(0, 6)
    setDrafts(next)
    try {
      window.localStorage.setItem('idavid-invoice-drafts', JSON.stringify(next))
    } catch {
      // ignore storage quota errors
    }
    setToast('Draft saved locally')
  }

  return (
    <div
      className="inv-app"
      style={{ '--inv-accent': invoice.accentColor } as React.CSSProperties}
    >
      {/* Top Studio Bar */}
      <header className="inv-topbar">
        <div className="inv-brand">
          <div className="inv-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
              <path d="M14 3v5h5M9 13h6M9 17h4" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <strong>Invoice Generator</strong>
            <span>Python Decimal &amp; PDF Generator</span>
          </div>
        </div>

        <div className="inv-topbar-actions">
          <div className="inv-preset-group" role="group" aria-label="Invoice templates">
            {PRESET_TEMPLATES.map((t) => (
              <button
                key={t.id}
                type="button"
                className="inv-ghost-btn"
                onClick={() => {
                  setInvoice(t.data)
                  setToast(`Loaded ${t.label}`)
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          <a className="inv-back-btn" href="/">← iDavid</a>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="inv-workspace">
        {/* Editable Paper Invoice Sheet */}
        <motion.section
          className={`inv-sheet has-header-${invoice.headerStyle}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Invoice editor"
        >
          {/* Header: Logo Dropzone + Customizable Header Design */}
          <div className={`inv-sheet-top is-${invoice.headerStyle}`}>
            <div className="inv-logo-slot">
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                hidden
              />
              {invoice.logoDataUrl ? (
                <div className="inv-logo-preview">
                  <img src={invoice.logoDataUrl} alt="Company logo" />
                  <button
                    type="button"
                    className="inv-logo-clear"
                    onClick={() => updateField('logoDataUrl', '')}
                    aria-label="Remove logo"
                  >
                    ×
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="inv-logo-drop"
                  onClick={() => logoInputRef.current?.click()}
                >
                  <span>+ Add Your Logo</span>
                </button>
              )}
            </div>

            <div className="inv-title-block">
              <input
                type="text"
                className="inv-doc-title-input"
                value={invoice.title}
                onChange={(e) => updateField('title', e.target.value)}
                aria-label="Document title"
              />
              <div className="inv-num-box">
                <span>#</span>
                <input
                  type="text"
                  value={invoice.number}
                  onChange={(e) => updateField('number', e.target.value)}
                  aria-label="Invoice number"
                />
              </div>
            </div>
          </div>

          {/* Parties & Metadata Split */}
          <div className="inv-meta-split">
            <div className="inv-parties-col">
              <textarea
                className="inv-textarea inv-from-box"
                rows={2}
                value={invoice.from}
                onChange={(e) => updateField('from', e.target.value)}
                placeholder="Who is this from?"
                aria-label="Who is this from"
              />

              <div className="inv-bill-ship-row">
                <div className="inv-field-group">
                  <label htmlFor="inv-bill-to">Bill To</label>
                  <textarea
                    id="inv-bill-to"
                    className="inv-textarea"
                    rows={2}
                    value={invoice.billTo}
                    onChange={(e) => updateField('billTo', e.target.value)}
                    placeholder="Who is this to?"
                  />
                </div>
                <div className="inv-field-group">
                  <label htmlFor="inv-ship-to">Ship To</label>
                  <textarea
                    id="inv-ship-to"
                    className="inv-textarea"
                    rows={2}
                    value={invoice.shipTo}
                    onChange={(e) => updateField('shipTo', e.target.value)}
                    placeholder="(optional)"
                  />
                </div>
              </div>
            </div>

            <div className="inv-dates-col">
              <label className="inv-date-row">
                <span>Date</span>
                <input
                  type="date"
                  value={invoice.date}
                  onChange={(e) => updateField('date', e.target.value)}
                />
              </label>
              <label className="inv-date-row">
                <span>Payment Terms</span>
                <input
                  type="text"
                  value={invoice.paymentTerms}
                  onChange={(e) => updateField('paymentTerms', e.target.value)}
                  placeholder="e.g. Net 14"
                />
              </label>
              <label className="inv-date-row">
                <span>Due Date</span>
                <input
                  type="date"
                  value={invoice.dueDate}
                  onChange={(e) => updateField('dueDate', e.target.value)}
                />
              </label>
              <label className="inv-date-row">
                <span>PO Number</span>
                <input
                  type="text"
                  value={invoice.poNumber}
                  onChange={(e) => updateField('poNumber', e.target.value)}
                />
              </label>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="inv-items-section">
            <div className="inv-items-head">
              <span>Item</span>
              <span>Quantity</span>
              <span>Rate</span>
              <span className="is-right">Amount</span>
            </div>

            <div className="inv-items-body">
              {invoice.items.map((item) => {
                const lineAmount = Math.max(0, item.quantity) * Math.max(0, item.rate)
                return (
                  <div className="inv-item-row" key={item.id}>
                    <input
                      type="text"
                      className="inv-input inv-desc-input"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, { description: e.target.value })}
                      placeholder="Description of item/service..."
                      aria-label="Item description"
                    />
                    <input
                      type="number"
                      min={0}
                      step="any"
                      className="inv-input inv-qty-input"
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, { quantity: Number(e.target.value) })}
                      aria-label="Quantity"
                    />
                    <div className="inv-money-input">
                      <span>{currencySym}</span>
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.rate}
                        onChange={(e) => updateItem(item.id, { rate: Number(e.target.value) })}
                        aria-label="Rate"
                      />
                    </div>
                    <div className="inv-amount-cell">
                      <span>{formatMoney(lineAmount, invoice.currency)}</span>
                      {invoice.items.length > 1 && (
                        <button
                          type="button"
                          className="inv-remove-row"
                          onClick={() => removeLineItem(item.id)}
                          aria-label="Remove line item"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <button type="button" className="inv-add-item-btn" onClick={addLineItem}>
              + Line Item
            </button>
          </div>

          {/* Footer: Notes/Terms + Totals Summary */}
          <div className="inv-bottom-split">
            <div className="inv-notes-col">
              <div className="inv-field-group">
                <label htmlFor="inv-notes">Notes</label>
                <textarea
                  id="inv-notes"
                  className="inv-textarea"
                  rows={2}
                  value={invoice.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Notes - any relevant information not already covered"
                />
              </div>
              <div className="inv-field-group">
                <label htmlFor="inv-terms">Terms</label>
                <textarea
                  id="inv-terms"
                  className="inv-textarea"
                  rows={2}
                  value={invoice.terms}
                  onChange={(e) => updateField('terms', e.target.value)}
                  placeholder="Terms and conditions - late fees, payment methods, delivery schedule"
                />
              </div>
            </div>

            <div className="inv-totals-col">
              <div className="inv-total-line">
                <span>Subtotal</span>
                <strong>{formatMoney(totals.subtotal, invoice.currency)}</strong>
              </div>

              <div className="inv-total-line">
                <span>Tax</span>
                <div className="inv-unit-input">
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={invoice.taxRate}
                    onChange={(e) => updateField('taxRate', Number(e.target.value))}
                    aria-label="Tax"
                  />
                  <span>{invoice.taxMode === 'percent' ? '%' : currencySym}</span>
                  <button
                    type="button"
                    className="inv-mode-toggle"
                    onClick={() =>
                      updateField('taxMode', invoice.taxMode === 'percent' ? 'flat' : 'percent')
                    }
                    title="Switch between % and fixed amount"
                    aria-label="Toggle tax unit"
                  >
                    ⇄
                  </button>
                </div>
              </div>

              {invoice.showDiscount && (
                <div className="inv-total-line">
                  <span className="inv-removable-lbl">
                    Discount
                    <button
                      type="button"
                      onClick={() => updateField('showDiscount', false)}
                      aria-label="Remove discount"
                    >
                      ×
                    </button>
                  </span>
                  <div className="inv-unit-input">
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={invoice.discountRate}
                      onChange={(e) => updateField('discountRate', Number(e.target.value))}
                      aria-label="Discount"
                    />
                    <span>{invoice.discountMode === 'percent' ? '%' : currencySym}</span>
                    <button
                      type="button"
                      className="inv-mode-toggle"
                      onClick={() =>
                        updateField(
                          'discountMode',
                          invoice.discountMode === 'percent' ? 'flat' : 'percent',
                        )
                      }
                      title="Switch between % and fixed amount"
                      aria-label="Toggle discount unit"
                    >
                      ⇄
                    </button>
                  </div>
                </div>
              )}

              {invoice.showShipping && (
                <div className="inv-total-line">
                  <span className="inv-removable-lbl">
                    Shipping
                    <button
                      type="button"
                      onClick={() => updateField('showShipping', false)}
                      aria-label="Remove shipping"
                    >
                      ×
                    </button>
                  </span>
                  <div className="inv-money-input is-compact">
                    <span>{currencySym}</span>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={invoice.shipping}
                      onChange={(e) => updateField('shipping', Number(e.target.value))}
                      aria-label="Shipping"
                    />
                  </div>
                </div>
              )}

              {(!invoice.showDiscount || !invoice.showShipping) && (
                <div className="inv-extra-links">
                  {!invoice.showDiscount && (
                    <button type="button" onClick={() => updateField('showDiscount', true)}>
                      + Discount
                    </button>
                  )}
                  {!invoice.showShipping && (
                    <button type="button" onClick={() => updateField('showShipping', true)}>
                      + Shipping
                    </button>
                  )}
                </div>
              )}

              <div className="inv-divider" />

              <div className="inv-total-line is-total">
                <span>Total</span>
                <strong>{formatMoney(totals.total, invoice.currency)}</strong>
              </div>

              <div className="inv-total-line">
                <span>Amount Paid</span>
                <div className="inv-money-input is-compact">
                  <span>{currencySym}</span>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={invoice.amountPaid}
                    onChange={(e) => updateField('amountPaid', Number(e.target.value))}
                    aria-label="Amount paid"
                  />
                </div>
              </div>

              <div className="inv-divider" />

              <div className="inv-total-line is-balance">
                <span>Balance Due</span>
                <strong>{formatMoney(totals.balanceDue, invoice.currency)}</strong>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Right Studio Sidebar */}
        <aside className="inv-sidebar">
          <div className="inv-side-card">
            <button
              type="button"
              className="inv-btn-primary"
              onClick={handleDownloadPythonPdf}
              disabled={downloadingPdf}
            >
              {downloadingPdf ? 'Generating PDF…' : 'Download PDF (Python)'}
            </button>

            <div className="inv-side-btn-row">
              <button type="button" className="inv-btn-soft" onClick={() => window.print()}>
                Print / Save
              </button>
              <button type="button" className="inv-btn-soft" onClick={handleSaveDraft}>
                Save Draft
              </button>
            </div>

            <div className="inv-engine-pill">
              <span className={`inv-engine-dot${pythonEngineState === 'python' ? ' is-live' : ''}`} />
              <span>
                {pythonEngineState === 'python'
                  ? 'Python Decimal & PDF API live'
                  : 'Python /api/invoice ready'}
              </span>
            </div>
          </div>

          <div className="inv-side-card">
            <span className="inv-side-label">Header Design</span>
            <div className="inv-header-presets" role="radiogroup" aria-label="Header layout style">
              {HEADER_DESIGNS.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  role="radio"
                  aria-checked={invoice.headerStyle === h.id}
                  className={`inv-header-opt${invoice.headerStyle === h.id ? ' is-active' : ''}`}
                  onClick={() => updateField('headerStyle', h.id)}
                  title={h.desc}
                >
                  <span className={`inv-mini-wire is-${h.id}`} aria-hidden="true">
                    <i className="w-bar" />
                    <i className="w-box" />
                    <i className="w-ttl" />
                  </span>
                  <strong>{h.label}</strong>
                </button>
              ))}
            </div>

            <span className="inv-side-label" style={{ marginTop: 14 }}>Header Accent</span>
            <div className="inv-swatches">
              {ACCENT_SWATCHES.map((s) => (
                <button
                  key={s.color}
                  type="button"
                  className={`inv-swatch-btn${invoice.accentColor === s.color ? ' is-active' : ''}`}
                  style={{ background: s.color }}
                  onClick={() => updateField('accentColor', s.color)}
                  title={s.name}
                  aria-label={s.name}
                />
              ))}
            </div>

            <label className="inv-side-label" htmlFor="inv-currency-select" style={{ marginTop: 14 }}>
              Currency
            </label>
            <select
              id="inv-currency-select"
              className="inv-select"
              value={invoice.currency}
              onChange={(e) => updateField('currency', e.target.value as CurrencyCode)}
            >
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                <option key={code} value={code}>
                  {CURRENCIES[code].label}
                </option>
              ))}
            </select>
          </div>

          {drafts.length > 0 && (
            <div className="inv-side-card">
              <div className="inv-drafts-head">
                <span className="inv-side-label" style={{ margin: 0 }}>Saved Drafts</span>
                <button
                  type="button"
                  onClick={() => {
                    setDrafts([])
                    window.localStorage.removeItem('idavid-invoice-drafts')
                  }}
                >
                  Clear
                </button>
              </div>
              <div className="inv-drafts-list">
                {drafts.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className="inv-draft-item"
                    onClick={() => {
                      setInvoice(d.data)
                      setToast(`Loaded ${d.label}`)
                    }}
                  >
                    <strong>{d.label}</strong>
                    <span>{d.totalLabel} · {d.savedAt}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </main>

      {toast && <div className="inv-toast">{toast}</div>}
    </div>
  )
}
