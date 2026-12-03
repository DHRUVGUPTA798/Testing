// Shows the real photo when `src` exists; otherwise an illustrated placeholder.
// (Real photos will come from Cloudinary in a later phase. Until then we avoid
// hot-linking random stock photos that may break or carry licence issues.)

const PALETTES = [
  { sky: '#dcebe6', wall: '#f6efe3', roof: '#0f4c45', accent: '#e07a4f', ground: '#b9d5c9' },
  { sky: '#f6e3d6', wall: '#fbf6ee', roof: '#a64e2d', accent: '#0f4c45', ground: '#e9cdb6' },
  { sky: '#e3e8f1', wall: '#f7f4ee', roof: '#31485f', accent: '#e07a4f', ground: '#c6d0de' },
]

// Turn the property id into a stable number so each card keeps the same colors.
function pickPalette(seed = '') {
  let sum = 0
  for (const ch of seed) sum += ch.charCodeAt(0)
  return PALETTES[sum % PALETTES.length]
}

function Scene({ type, c }) {
  if (type === 'house') {
    return (
      <>
        <rect x="120" y="120" width="160" height="100" fill={c.wall} />
        <path d="M105 125 200 55l95 70z" fill={c.roof} />
        <rect x="186" y="160" width="28" height="60" rx="3" fill={c.accent} />
        <rect x="140" y="140" width="32" height="30" rx="2" fill={c.sky} />
        <rect x="228" y="140" width="32" height="30" rx="2" fill={c.sky} />
        <circle cx="335" cy="150" r="30" fill={c.roof} opacity="0.85" />
        <rect x="332" y="170" width="6" height="50" fill={c.roof} />
      </>
    )
  }
  if (type === 'room') {
    return (
      <>
        <rect x="70" y="40" width="130" height="110" rx="6" fill={c.sky} stroke={c.roof} strokeWidth="6" />
        <path d="M135 40v110M70 95h130" stroke={c.roof} strokeWidth="4" />
        <rect x="215" y="120" width="130" height="64" rx="8" fill={c.accent} />
        <rect x="215" y="104" width="46" height="26" rx="8" fill={c.wall} />
        <rect x="60" y="184" width="290" height="10" rx="5" fill={c.roof} opacity="0.35" />
        <rect x="90" y="170" width="70" height="14" rx="3" fill={c.roof} />
      </>
    )
  }
  // flat / apartment block
  return (
    <>
      <rect x="110" y="50" width="180" height="170" rx="4" fill={c.wall} />
      <rect x="110" y="50" width="180" height="14" fill={c.roof} />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={128 + col * 52}
            y={82 + row * 42}
            width="32"
            height="28"
            rx="2"
            fill={row === 1 && col === 1 ? c.accent : c.sky}
          />
        )),
      )}
      <rect x="187" y="190" width="26" height="30" rx="2" fill={c.roof} />
    </>
  )
}

export default function PropertyImage({ src, type, seed, alt, className = '' }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  }
  const c = pickPalette(seed)
  return (
    <svg
      viewBox="0 0 400 260"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${alt} (illustration)`}
      className={`h-full w-full ${className}`}
    >
      <rect width="400" height="260" fill={c.sky} />
      <circle cx="330" cy="55" r="22" fill={c.accent} opacity="0.55" />
      <rect y="218" width="400" height="42" fill={c.ground} />
      <Scene type={type} c={c} />
    </svg>
  )
}
