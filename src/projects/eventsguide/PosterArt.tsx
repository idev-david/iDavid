import type { FloatingPoster } from './data'

export function PosterArt({
  poster,
  variant = 'base',
}: {
  poster: FloatingPoster
  variant?: 'base' | 'portal'
}) {
  if (variant === 'portal' && poster.portalImage) {
    return (
      <div className="lumo-poster-inner lumo-poster-photo">
        <img src={poster.portalImage} alt="" loading="eager" />
      </div>
    )
  }

  switch (poster.id) {
    case 'fp-1': // BEACH PARTY SUMMER25
      return (
        <div
          className="lumo-poster-inner lumo-art-beach"
          style={{
            background: 'linear-gradient(180deg, #2563eb 0%, #60a5fa 38%, #f9a8d4 66%, #f1f5f9 100%)',
            color: '#ffffff',
          }}
        >
          <span className="art-top-caps" style={{ color: '#e0f2fe' }}>AUGUST 28TH</span>
          <strong className="art-bold-sm">BEACH PARTY</strong>
          <span className="art-micro">DJ SET &amp; LIGHT SHOW</span>
          <div className="art-bottom-bar">SUMMER25</div>
        </div>
      )

    case 'fp-2': // Cocktail Hour (photo + dark emerald tint)
      return (
        <div className="lumo-poster-inner lumo-art-photo-card" style={{ color: '#ecfdf5' }}>
          <img
            className="art-photo-bg"
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=360&q=80"
            alt=""
          />
          <div
            className="art-photo-tint"
            style={{ background: 'linear-gradient(180deg, rgba(2,44,34,0.72) 0%, rgba(6,78,59,0.45) 55%, rgba(2,44,34,0.86) 100%)' }}
          />
          <span className="art-serif-italic" style={{ position: 'relative', fontSize: '14px' }}>
            Cocktail Hour
          </span>
          <span className="art-micro" style={{ position: 'relative', marginTop: 'auto' }}>
            JOIN US &amp; HAVE FUN
          </span>
        </div>
      )

    case 'fp-3': // Wedding / Love is in the air
      return (
        <div
          className="lumo-poster-inner"
          style={{ background: 'linear-gradient(180deg, #fff5f5 0%, #ffe4e6 100%)', color: '#be123c' }}
        >
          <svg className="art-svg-lg" viewBox="0 0 80 72" aria-hidden="true" style={{ width: '78px', height: '70px' }}>
            <circle cx="29" cy="18" r="6.5" fill="#fecdd3" />
            <path d="M18 68c2-22 6-36 11-36s9 14 11 36Z" fill="#ffffff" stroke="#fda4af" strokeWidth="1.5" />
            <circle cx="51" cy="16" r="6.5" fill="#1e293b" />
            <path d="M41 68V34c0-4 4-7 10-7s10 3 10 7v34Z" fill="#1e3a8a" />
          </svg>
          <span className="art-serif-italic" style={{ color: '#e11d48', fontSize: '12px' }}>
            Love is in the air
          </span>
        </div>
      )

    case 'fp-4': // BREATHE YOGA SESSION (warm sunset photo)
      return (
        <div className="lumo-poster-inner lumo-art-photo-card" style={{ color: '#fffbeb' }}>
          <img
            className="art-photo-bg"
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=360&q=80"
            alt=""
          />
          <div
            className="art-photo-tint"
            style={{ background: 'linear-gradient(180deg, rgba(254,243,199,0.55) 0%, rgba(234,88,12,0.28) 55%, rgba(67,20,7,0.78) 100%)' }}
          />
          <strong className="art-cond-lg" style={{ position: 'relative', color: '#291004', letterSpacing: '-0.04em' }}>
            BREATHE
          </strong>
          <span className="art-micro" style={{ position: 'relative', marginTop: 'auto', color: '#fef3c7' }}>
            YOGA SESSION
          </span>
        </div>
      )

    case 'fp-5': // WORKSHOP (lavender with expressive line art)
      return (
        <div className="lumo-poster-inner" style={{ background: '#c4b5fd', color: '#111827' }}>
          <svg className="art-svg-lg" viewBox="0 0 84 64" aria-hidden="true" style={{ width: '82px', height: '64px' }}>
            <path d="M16 14l4 4m42-6-4 5m8 18h6M10 38l5-2" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="34" cy="20" r="8" fill="#ddd6fe" stroke="#111827" strokeWidth="2.2" />
            <path d="M20 46c2-11 26-11 28 0" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M46 16l18 18-7 7-18-18 7-7Z" fill="#a78bfa" stroke="#111827" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M36 48c6-5 12-5 18 0" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <strong className="art-bold-md" style={{ marginTop: 'auto' }}>WORKSHOP</strong>
        </div>
      )

    case 'fp-6': // make the earth happy (lush botanical photo)
      return (
        <div className="lumo-poster-inner lumo-art-photo-card" style={{ color: '#ffffff' }}>
          <img
            className="art-photo-bg"
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=360&q=80"
            alt=""
          />
          <div className="art-photo-tint" style={{ background: 'rgba(6, 78, 59, 0.35)' }} />
          <strong className="art-serif-sm" style={{ position: 'relative', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
            make<br />the earth<br />happy
          </strong>
        </div>
      )

    case 'fp-7': // Happy THANKSGIVING (cream with vintage turkey illustration)
      return (
        <div className="lumo-poster-inner" style={{ background: '#fbf4dc', color: '#b91c1c', position: 'relative' }}>
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            style={{ position: 'absolute', inset: '10px', width: 'calc(100% - 20px)', height: 'calc(100% - 20px)', opacity: 0.22 }}
          >
            <path d="M20 62 C18 32 38 16 50 16 C62 16 82 32 80 62 Z" fill="#92400e" />
            <circle cx="50" cy="56" r="18" fill="#78350f" />
            <path d="M46 72 L42 88 M54 72 L58 88" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span className="art-serif-italic" style={{ position: 'relative', color: '#78350f', fontSize: '16px' }}>
            Happy
          </span>
          <strong className="art-cond-md" style={{ position: 'relative', color: '#b91c1c' }}>
            THANKS<br />GIVING
          </strong>
        </div>
      )

    case 'fp-8': // Poker NIGHT (photo of cards & chips)
      return (
        <div className="lumo-poster-inner lumo-art-photo-card" style={{ color: '#ffffff' }}>
          <img
            className="art-photo-bg"
            src="https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&w=360&q=80"
            alt=""
          />
          <div
            className="art-photo-tint"
            style={{ background: 'linear-gradient(135deg, rgba(6,78,59,0.72) 0%, rgba(9,9,11,0.5) 100%)' }}
          />
          <div style={{ position: 'relative', alignSelf: 'flex-start', textAlign: 'left' }}>
            <span className="art-serif-italic" style={{ display: 'block', fontSize: '15px' }}>Poker</span>
            <strong className="art-micro" style={{ letterSpacing: '0.18em' }}>NIGHT</strong>
          </div>
        </div>
      )

    case 'fp-9': // DINNER PARTY (overhead dinner spread photo)
      return (
        <div className="lumo-poster-inner lumo-art-photo-card" style={{ color: '#fde047' }}>
          <img
            className="art-photo-bg"
            src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=360&q=80"
            alt=""
          />
          <div className="art-photo-tint" style={{ background: 'rgba(12, 10, 9, 0.52)' }} />
          <span className="art-micro" style={{ position: 'relative', color: '#fef9c3' }}>GOOD FRIENDS</span>
          <strong className="art-cond-sm" style={{ position: 'relative', textShadow: '0 2px 10px rgba(0,0,0,0.7)' }}>
            DINNER<br />PARTY
          </strong>
          <span className="art-micro" style={{ position: 'relative', color: '#fef9c3' }}>GOOD FOOD</span>
        </div>
      )

    case 'fp-10': // IT'S BBQ DAY (red/cream sunburst + grill)
      return (
        <div
          className="lumo-poster-inner"
          style={{
            background: 'radial-gradient(circle at 50% 60%, #ffffff 0%, #fecdd3 55%, #ef4444 100%)',
            color: '#1e3a8a',
          }}
        >
          <strong className="art-bold-sm" style={{ color: '#dc2626', fontSize: '16px' }}>
            <span style={{ fontSize: '9px', display: 'block', color: '#1e3a8a' }}>IT&apos;S</span>
            BBQ <span style={{ fontSize: '9px', color: '#1e3a8a' }}>DAY</span>
          </strong>
          <svg className="art-svg-sm" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M10 18a10 10 0 0 0 20 0H10Zm6 9-2 6m10-6 2 6M8 18h24" fill="#1e3a8a" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      )

    case 'fp-11': // LET'S RUN (sunlit runners photo + lime-blue tint)
      return (
        <div className="lumo-poster-inner lumo-art-photo-card" style={{ color: '#ffffff' }}>
          <img
            className="art-photo-bg"
            src="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=360&q=80"
            alt=""
          />
          <div
            className="art-photo-tint"
            style={{ background: 'linear-gradient(170deg, rgba(190,242,100,0.48) 0%, rgba(37,99,235,0.62) 60%, rgba(30,58,138,0.82) 100%)' }}
          />
          <strong className="art-cond-md" style={{ position: 'relative', marginTop: 'auto', textShadow: '0 2px 10px rgba(0,0,0,0.45)' }}>
            LET&apos;S<br />RUN
          </strong>
        </div>
      )

    case 'fp-12': // PIZZA (overhead pizza photo + golden pill)
      return (
        <div className="lumo-poster-inner lumo-art-photo-card" style={{ color: '#ffffff' }}>
          <img
            className="art-photo-bg"
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=360&q=80"
            alt=""
          />
          <div className="art-photo-tint" style={{ background: 'rgba(234, 88, 12, 0.22)' }} />
          <strong
            className="art-bold-md"
            style={{
              position: 'relative',
              background: '#facc15',
              color: '#7c2d12',
              border: '2px solid #ffffff',
              padding: '3px 14px',
              borderRadius: '999px',
              boxShadow: '0 6px 16px rgba(0,0,0,0.28)',
            }}
          >
            PIZZA
          </strong>
        </div>
      )

    case 'fp-13': // HACK (neon keyboard photo + caption card)
      return (
        <div className="lumo-poster-inner lumo-art-photo-card" style={{ color: '#ffffff' }}>
          <img
            className="art-photo-bg"
            src="https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=360&q=80"
            alt=""
          />
          <div className="art-photo-tint" style={{ background: 'linear-gradient(135deg, rgba(15,23,42,0.35), rgba(219,39,119,0.35))' }} />
          <div
            style={{
              position: 'relative',
              marginTop: 'auto',
              marginLeft: 'auto',
              background: 'rgba(255,255,255,0.92)',
              color: '#0f172a',
              fontSize: '7.5px',
              fontWeight: 700,
              lineHeight: 1.25,
              padding: '5px 7px',
              borderRadius: '7px',
              textAlign: 'left',
              maxWidth: '72%',
            }}
          >
            Hackathons are where your crazy idea becomes reality
          </div>
        </div>
      )

    case 'fp-14': // BOOK TALK
      return (
        <div
          className="lumo-poster-inner"
          style={{
            background: 'repeating-conic-gradient(from 0deg, #fde047 0deg 18deg, #fb7185 18deg 36deg, #38bdf8 36deg 54deg, #4ade80 54deg 72deg)',
            color: '#18181b',
          }}
        >
          <div className="art-comic-burst">
            <strong>BOOK<br />TALK</strong>
          </div>
        </div>
      )

    case 'fp-15': // Paris AI Hackathon
      return (
        <div
          className="lumo-poster-inner"
          style={{ background: 'linear-gradient(180deg, #4f46e5 0%, #818cf8 45%, #e0e7ff 100%)', color: '#ffffff' }}
        >
          <span className="art-micro" style={{ fontSize: '9.5px', opacity: 0.95 }}>Paris AI Hackathon</span>
          <strong style={{ fontSize: '28px', marginTop: '6px', letterSpacing: '-0.04em' }}>&lt;/&gt;</strong>
        </div>
      )

    default: // fp-16 PITCH YOUR IDEA
      return (
        <div
          className="lumo-poster-inner"
          style={{ background: 'linear-gradient(135deg, #fef08a 0%, #e9d5ff 55%, #c084fc 100%)', color: '#4c1d95' }}
        >
          <svg className="art-svg-md" viewBox="0 0 64 52" aria-hidden="true" style={{ width: '58px', height: '48px' }}>
            <path d="M12 24v8l28 10V14L12 24Z" fill="#ec4899" stroke="#3b0764" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M40 16l12-5v26l-12-5" fill="#38bdf8" stroke="#3b0764" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M20 34l4 10h6l-3-8" fill="#fde047" stroke="#3b0764" strokeWidth="2.2" strokeLinejoin="round" />
          </svg>
          <strong className="art-bold-sm" style={{ color: '#6d28d9' }}>
            PITCH<br />YOUR IDEA
          </strong>
        </div>
      )
  }
}
