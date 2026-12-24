export function ToolLogo({ tool }: { tool: string }) {
  const key = tool.toLowerCase()

  if (key === 'javascript') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#F7DF1E" />
        <path
          d="M10.4 16.9c0 1.45-.85 2.15-2.1 2.15-.95 0-1.58-.48-1.92-1.15l1.36-.82c.2.35.42.62.82.62.42 0 .68-.18.68-.86V11.6h1.16v5.3Zm2.2-.02c.35.62.9 1.04 1.85 1.04.76 0 1.24-.38 1.24-.9 0-.62-.5-.84-1.34-1.2l-.46-.2c-1.32-.56-2.2-1.26-2.2-2.74 0-1.36 1.04-2.4 2.66-2.4 1.15 0 1.98.4 2.58 1.44l-1.4.9c-.3-.55-.64-.77-1.18-.77-.54 0-.88.34-.88.77 0 .54.34.76 1.14 1.1l.46.2c1.56.66 2.44 1.34 2.44 2.86 0 1.64-1.28 2.54-3 2.54-1.68 0-2.76-.8-3.28-1.84l1.42-.8Z"
          fill="#1A1600"
        />
      </svg>
    )
  }

  if (key === 'typescript') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#3178C6" />
        <path
          d="M10.9 12.6H8.6v6.2H6.9v-6.2H4.6v-1.4h6.3v1.4Zm1.5 4.45c.46.32 1.14.62 1.92.62.82 0 1.28-.32 1.28-.8 0-.46-.34-.72-1.32-1.08-1.32-.48-2.06-1.14-2.06-2.3 0-1.32 1.08-2.28 2.82-2.28.88 0 1.54.2 2.02.46l-.48 1.38c-.36-.2-.9-.4-1.56-.4-.76 0-1.16.34-1.16.72 0 .48.4.7 1.42 1.08 1.36.5 1.96 1.18 1.96 2.34 0 1.32-.98 2.36-3.02 2.36-.96 0-1.86-.26-2.34-.56l.52-1.54Z"
          fill="#fff"
        />
      </svg>
    )
  }

  if (key === 'react' || key === 'react native') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#182026" />
        <circle cx="12" cy="12" r="1.7" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.2">
          <ellipse cx="12" cy="12" rx="7.6" ry="3" />
          <ellipse cx="12" cy="12" rx="7.6" ry="3" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="7.6" ry="3" transform="rotate(120 12 12)" />
        </g>
      </svg>
    )
  }

  if (key === 'next.js') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#111113" />
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <path d="M8.8 16.2V7.8l7.8 9.8" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M15.2 7.8v5.2" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    )
  }

  if (key === 'vite') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#231D3A" />
        <path d="M18.6 6.2 12.3 18.4c-.16.3-.58.3-.74 0L5.4 6.2c-.2-.36.12-.78.52-.7l6.08 1.24 6.08-1.24c.4-.08.72.34.52.7Z" fill="#646CFF" />
        <path d="M14.7 5.2 10.4 6.1l-.5 5.4 2.1-.5-.6 3.5 3.6-5.2-2.1.4 1.8-4.5Z" fill="#FFCE2D" />
      </svg>
    )
  }

  if (key === 'html') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#FFF4F0" />
        <path d="M5 3.6h14l-1.3 14.5L12 20l-5.7-1.9L5 3.6Z" fill="#E34F26" />
        <path d="M12 4.9v13.8l4.6-1.5 1.1-12.3H12Z" fill="#EF652A" />
        <path d="M8 7.5h8l-.2 1.9H10l.2 1.8h5.4l-.5 4.6-3.1.9-3.1-.9-.2-2.2h1.8l.1.9 1.4.4 1.4-.4.2-1.7H8.4L8 7.5Z" fill="#fff" />
      </svg>
    )
  }

  if (key === 'css') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#EFF7FF" />
        <path d="M5 3.6h14l-1.3 14.5L12 20l-5.7-1.9L5 3.6Z" fill="#1572B6" />
        <path d="M12 4.9v13.8l4.6-1.5 1.1-12.3H12Z" fill="#33A9DC" />
        <path d="M8.1 7.5h7.8l-.2 1.9h-5.5l.2 1.7h5.1l-.4 4.6-3.1.9-3.1-.9-.2-2h1.8l.1.8 1.4.4 1.4-.4.2-1.7H8.6l-.5-5.3Z" fill="#fff" />
      </svg>
    )
  }

  if (key === 'node.js') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#1A2E1C" />
        <path d="M12 4.2 18.6 8v8L12 19.8 5.4 16V8L12 4.2Z" fill="#3C873A" />
        <path d="M9.6 15V9l4.8 6V9" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (key === 'express') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#232325" />
        <text x="12" y="15.2" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600" fontFamily="-apple-system, sans-serif">ex</text>
      </svg>
    )
  }

  if (key === 'python') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#F4F7FB" />
        <path d="M11.9 4.2c-2.8 0-2.6 1.2-2.6 1.2v1.3h2.7v.4H8.2S6.2 6.85 6.2 9.7c0 2.85 1.8 2.75 1.8 2.75h1.1v-1.32s-.05-1.8 1.78-1.8h3.06s1.72.03 1.72-1.66V5.78s.26-1.58-3.76-1.58Zm-1.58.9a.56.56 0 1 1 0 1.12.56.56 0 0 1 0-1.12Z" fill="#3776AB" />
        <path d="M12.1 19.8c2.8 0 2.6-1.2 2.6-1.2v-1.3h-2.7v-.4h3.8s2 .22 2-2.63c0-2.85-1.8-2.75-1.8-2.75h-1.1v1.32s.05 1.8-1.78 1.8h-3.06s-1.72-.03-1.72 1.66v1.89s-.26 1.61 3.76 1.61Zm1.58-.9a.56.56 0 1 1 0-1.12.56.56 0 0 1 0 1.12Z" fill="#FFD43B" />
      </svg>
    )
  }

  if (key === 'rest apis') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#1D4ED8" />
        <path d="M8.5 7.5c-1.1 0-1.5.7-1.5 1.7v1.4c0 .7-.4 1.2-1 1.4.6.2 1 .7 1 1.4v1.4c0 1 .4 1.7 1.5 1.7M15.5 7.5c1.1 0 1.5.7 1.5 1.7v1.4c0 .7.4 1.2 1 1.4-.6.2-1 .7-1 1.4v1.4c0 1-.4 1.7-1.5 1.7" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  }

  if (key === 'api integration') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#0F766E" />
        <path d="M9.5 14.5 14.5 9.5M8.2 11.2 6.8 12.6a2.6 2.6 0 0 0 3.7 3.7l1.4-1.4M15.8 12.8l1.4-1.4a2.6 2.6 0 0 0-3.7-3.7l-1.4 1.4" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    )
  }

  if (key === 'webhooks') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#6D28D9" />
        <circle cx="12" cy="7.5" r="2.1" fill="#fff" />
        <circle cx="7.6" cy="15.4" r="2.1" fill="#fff" />
        <circle cx="16.4" cy="15.4" r="2.1" fill="#fff" />
        <path d="M12 7.5 7.6 15.4h8.8L12 7.5Z" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    )
  }

  if (key === 'expo') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#111116" />
        <path d="M6.8 16.5 11.2 8c.36-.68 1.24-.68 1.6 0l4.4 8.5" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (key === 'flutter') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#ffffff" />
        <path d="M13.6 3.5 5.2 11.9l2.6 2.6L18.8 3.5h-5.2Z" fill="#47C5FB" />
        <path d="m13.6 11.4-4.5 4.5 2.6 2.6 2-2 5.1-5.1h-5.2Z" fill="#47C5FB" />
        <path d="m11.7 18.5 1.9 1.9h5.2l-4.5-4.5-2.6 2.6Z" fill="#00569E" />
        <path d="m9.1 15.9 2.6-2.6 2.6 2.6-2.6 2.6-2.6-2.6Z" fill="#00B5F8" />
      </svg>
    )
  }

  if (key === 'three.js') {
    // Authentic Three.js 4x4 subdivided wireframe triangle
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#ffffff" />
        <g fill="none" stroke="#111113" strokeWidth="1.15" strokeLinejoin="round" strokeLinecap="round">
          <path d="M4.6 4.8 19.6 8.8 8.6 19.8Z" />
          <path d="M8.35 5.8 11.35 17.05M12.1 6.8 14.1 14.3M15.85 7.8 16.85 11.55" />
          <path d="M5.6 8.55 16.85 11.55M6.6 12.3 14.1 14.3M7.6 16.05 11.35 17.05" />
          <path d="M5.6 8.55 8.35 5.8M6.6 12.3 12.1 6.8M7.6 16.05 15.85 7.8" />
        </g>
      </svg>
    )
  }

  if (key === 'motion') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#FFF312" />
        <path d="M5.5 16.5 9.2 7.5l2.8 5.2 2.8-5.2 3.7 9" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (key === 'webgl') {
    // Authentic WebGL crimson crescent swoosh + WebGL wordmark
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#ffffff" />
        <path d="M15.6 7.4C13.6 5.9 10.6 5.7 8 6.8 4.4 8.3 2.7 11.7 4 14.6c1.2 2.7 4.7 3.8 8.3 2.7 1.3-.4 2.4-1 3.3-1.8-1.1.6-2.4.9-3.7.8-2.9-.2-5.1-2.1-5-4.4.1-2.2 2.4-4 5.3-4.1 1.2 0 2.4.2 3.4.6Z" fill="#990000" />
        <text x="14.2" y="13.8" textAnchor="middle" fill="#990000" fontSize="5.4" fontWeight="750" letterSpacing="-0.03em" fontFamily="-apple-system, sans-serif">WebGL</text>
      </svg>
    )
  }

  if (key === 'git') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#FFF4F1" />
        <rect x="5" y="5" width="14" height="14" rx="2.8" transform="rotate(45 12 12)" fill="#F05032" />
        <circle cx="10.4" cy="9.6" r="1.25" fill="#fff" />
        <circle cx="10.4" cy="14.4" r="1.25" fill="#fff" />
        <circle cx="14.4" cy="12" r="1.25" fill="#fff" />
        <path d="M10.4 9.6v4.8M10.4 9.6l4 2.4" stroke="#fff" strokeWidth="1.3" />
      </svg>
    )
  }

  if (key === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#161B22" />
        <path
          d="M12 5.4a6.6 6.6 0 0 0-2.1 12.86c.33.06.45-.14.45-.32v-1.15c-1.83.4-2.22-.88-2.22-.88-.3-.76-.73-.96-.73-.96-.6-.41.05-.4.05-.4.66.05 1.01.68 1.01.68.59 1 1.54.72 1.92.55.06-.43.23-.72.42-.88-1.46-.17-3-.73-3-3.25 0-.72.26-1.3.68-1.76-.07-.17-.3-.84.06-1.75 0 0 .56-.18 1.82.68a6.3 6.3 0 0 1 3.3 0c1.26-.86 1.82-.68 1.82-.68.36.91.13 1.58.06 1.75.42.46.68 1.04.68 1.76 0 2.53-1.54 3.08-3.01 3.24.24.2.45.6.45 1.22v1.8c0 .18.12.39.46.32A6.6 6.6 0 0 0 12 5.4Z"
          fill="#fff"
        />
      </svg>
    )
  }

  if (key === 'claude code') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#D97757" />
        <path d="M12 5.5v13M5.5 12h13M7.4 7.4l9.2 9.2M16.6 7.4l-9.2 9.2" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    )
  }

  if (key === 'openai moderation api') {
    // Official OpenAI knot SVG mark on crisp white tile
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#ffffff" />
        <path
          d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z"
          fill="#111113"
          transform="translate(2.4 2.4) scale(0.8)"
        />
      </svg>
    )
  }

  if (key === 'ai agent workflows') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#4338CA" />
        <circle cx="7.5" cy="8.5" r="2" fill="#fff" />
        <circle cx="16.5" cy="8.5" r="2" fill="#fff" />
        <circle cx="12" cy="16" r="2.2" fill="#A5B4FC" />
        <path d="M9.4 9.6 12 14l2.6-4.4M9.5 8.5h5" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    )
  }

  if (key === 'fastapi') {
    return (
      <svg viewBox="0 0 256 256" aria-hidden="true">
        <rect width="256" height="256" fill="#ffffff" />
        <path
          transform="translate(24 24) scale(0.8125)"
          fill="#009688"
          d="M128 0C57.33 0 0 57.33 0 128s57.33 128 128 128s128-57.33 128-128S198.67 0 128 0m-6.67 230.605v-80.288H76.699l64.128-124.922v80.288h42.966z"
        />
      </svg>
    )
  }

  if (key === 'flask') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#ffffff" />
        <path
          transform="translate(2.4 2.4) scale(0.8)"
          fill="#111113"
          d="M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018l-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004c.106.062.127.128.13.327Zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.4 19.4 0 0 1-1.81-2.83zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647c-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178c2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.3.3 0 0 1 .342.086l.748-.288a.31.31 0 0 1 .341.086z"
        />
      </svg>
    )
  }

  if (key === 'django') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#092E20" />
        <path
          transform="translate(2.9 2.6) scale(0.76)"
          fill="#ffffff"
          d="M11.146 0h3.924v18.165c-2.013.382-3.491.535-5.096.535-4.791 0-7.288-2.166-7.288-6.32 0-4.001 2.65-6.6 6.753-6.6.637 0 1.121.051 1.707.204V0zm0 9.143a3.894 3.894 0 0 0-1.325-.204c-1.988 0-3.134 1.223-3.134 3.364 0 2.09 1.096 3.236 3.109 3.236.433 0 .79-.025 1.35-.102V9.142zM21.314 6.06v9.097c0 3.134-.229 4.638-.917 5.937-.637 1.249-1.478 2.039-3.211 2.905l-3.644-1.733c1.733-.815 2.574-1.529 3.109-2.625.561-1.121.739-2.421.739-5.835V6.059h3.924zM17.39.021h3.924v4.026H17.39V.021z"
        />
      </svg>
    )
  }

  if (key === 'php') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#4F5B93" />
        <ellipse cx="12" cy="12" rx="9" ry="5.5" fill="#777BB4" stroke="#fff" strokeWidth="1" />
        <text x="12" y="14.2" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="750" fontStyle="italic" letterSpacing="-0.02em" fontFamily="-apple-system, sans-serif">php</text>
      </svg>
    )
  }

  if (key === 'functional testing') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#16A34A" />
        <path d="m7.2 12.2 3.1 3.1 6.5-6.6" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (key === 'regression testing') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#0891B2" />
        <path d="M16.5 9.5A5.2 5.2 0 0 0 7.4 9M7.5 14.5a5.2 5.2 0 0 0 9.1.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M16.8 6.8v2.9h-2.9M7.2 17.2v-2.9h2.9" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (key === 'pos testing') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#D97706" />
        <rect x="6.5" y="7.5" width="11" height="9" rx="2" fill="none" stroke="#fff" strokeWidth="1.7" />
        <path d="M6.8 11h10.4" stroke="#fff" strokeWidth="1.7" />
      </svg>
    )
  }

  // Bug reporting / fallback
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" fill="#E11D48" />
      <rect x="8.5" y="8" width="7" height="9" rx="3.5" fill="#fff" />
      <path d="M6.5 10.5h2M15.5 10.5h2M6.5 14.5h2M15.5 14.5h2M9.5 6.5l1.2 1.5M14.5 6.5l-1.2 1.5" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}
