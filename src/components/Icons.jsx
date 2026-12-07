const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const paths = {
  phone: (
    <path
      {...stroke}
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
    />
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.13-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.13.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29z"
    />
  ),
  mail: (
    <>
      <rect {...stroke} x="2" y="4" width="20" height="16" rx="3" />
      <path {...stroke} d="m3 7 8.2 5.6a1.5 1.5 0 0 0 1.6 0L21 7" />
    </>
  ),
  'arrow-right': <path {...stroke} d="M4 12h15m-6-6 6 6-6 6" />,
  'arrow-up-right': <path {...stroke} d="M7 17 17 7M8 7h9v9" />,
  check: <path {...stroke} d="M20 6 9 17l-5-5" />,
  sparkles: (
    <>
      <path {...stroke} d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path {...stroke} d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
    </>
  ),
  globe: (
    <>
      <circle {...stroke} cx="12" cy="12" r="9" />
      <path {...stroke} d="M3 12h18M12 3c2.5 2.6 3.7 5.7 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.7-3.7-9S9.5 5.6 12 3z" />
    </>
  ),
  smartphone: (
    <>
      <rect {...stroke} x="6" y="2" width="12" height="20" rx="3" />
      <path {...stroke} d="M11 18h2" />
    </>
  ),
  shield: (
    <>
      <path {...stroke} d="M12 22s8-3.6 8-10V5.5L12 2.5 4 5.5V12c0 6.4 8 10 8 10z" />
      <path {...stroke} d="m8.8 11.8 2.2 2.2 4.2-4.4" />
    </>
  ),
  users: (
    <>
      <circle {...stroke} cx="9" cy="8" r="3.5" />
      <path {...stroke} d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.2a3.5 3.5 0 0 1 0 6.6M18 14.4a6.5 6.5 0 0 1 3.5 5.6" />
    </>
  ),
  zap: <path {...stroke} d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />,
  headset: (
    <>
      <path {...stroke} d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect {...stroke} x="2.5" y="13" width="4" height="6.5" rx="1.6" />
      <rect {...stroke} x="17.5" y="13" width="4" height="6.5" rx="1.6" />
      <path {...stroke} d="M20 19.5v.5a2.5 2.5 0 0 1-2.5 2.5H13" />
    </>
  ),
  rocket: (
    <>
      <path {...stroke} d="M6 15c-1.5 1.5-2 6-2 6s4.5-.5 6-2M14 4.5C16.5 3 20.5 3.5 20.5 3.5S21 7.5 19.5 10L12 17.5l-5.5-5.5L14 4.5z" />
      <circle {...stroke} cx="15" cy="9" r="1.6" />
    </>
  ),
  school: (
    <>
      <path {...stroke} d="m12 2 9 4.5-9 4.5-9-4.5L12 2z" />
      <path {...stroke} d="M5.5 9v5.5c0 2.5 3 4.5 6.5 4.5s6.5-2 6.5-4.5V9M12 19v3" />
    </>
  ),
  hospital: (
    <>
      <path {...stroke} d="M3 21V8l9-5 9 5v13" />
      <path {...stroke} d="M2 21h20M12 8v6M9 11h6" />
    </>
  ),
  store: (
    <>
      <path {...stroke} d="M3 9.5 5 4h14l2 5.5" />
      <path {...stroke} d="M4 9.5V20h16V9.5M9 20v-5.5h6V20" />
      <path {...stroke} d="M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
    </>
  ),
  briefcase: (
    <>
      <rect {...stroke} x="2.5" y="7" width="19" height="13" rx="2.5" />
      <path {...stroke} d="M8.5 7V5.5A2 2 0 0 1 10.5 3.5h3a2 2 0 0 1 2 2V7M2.5 12.5h19" />
    </>
  ),
  code: <path {...stroke} d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />,
  layout: (
    <>
      <rect {...stroke} x="3" y="3" width="18" height="18" rx="3" />
      <path {...stroke} d="M3 9h18M9 21V9" />
    </>
  ),
  search: (
    <>
      <circle {...stroke} cx="11" cy="11" r="7" />
      <path {...stroke} d="m20 20-3.5-3.5" />
    </>
  ),
  clock: (
    <>
      <circle {...stroke} cx="12" cy="12" r="9" />
      <path {...stroke} d="M12 7v5.2l3.4 2" />
    </>
  ),
  star: (
    <path
      {...stroke}
      fill="currentColor"
      d="m12 2.6 2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45L2.6 9.45l6.5-.95L12 2.6z"
    />
  ),
  'map-pin': (
    <>
      <path {...stroke} d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12z" />
      <circle {...stroke} cx="12" cy="10" r="2.6" />
    </>
  ),
  menu: <path {...stroke} d="M4 7h16M4 12h16M4 17h16" />,
  x: <path {...stroke} d="M6 6l12 12M18 6 6 18" />,
  play: <path {...stroke} d="M8 5.5v13l11-6.5-11-6.5z" />,
  award: (
    <>
      <circle {...stroke} cx="12" cy="9" r="5.5" />
      <path {...stroke} d="m8.5 13.5-1.5 8 5-2.7 5 2.7-1.5-8" />
    </>
  ),
  wallet: (
    <>
      <path {...stroke} d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7.5z" />
      <path {...stroke} d="M3 8.5h15M16.5 13h2.5" />
    </>
  ),
  chat: (
    <>
      <path {...stroke} d="M21 12a8 8 0 0 1-8 8H7l-4 3v-5.5A8 8 0 0 1 11 4h2a8 8 0 0 1 8 8z" />
      <path {...stroke} d="M8.5 11h7M8.5 14.5h4" />
    </>
  ),
  laptop: (
    <>
      <rect {...stroke} x="4" y="5" width="16" height="11" rx="2" />
      <path {...stroke} d="M2 19.5h20" />
    </>
  ),
  calendar: (
    <>
      <rect {...stroke} x="3" y="5" width="18" height="16" rx="2.5" />
      <path {...stroke} d="M8 3v4M16 3v4M3 10h18" />
    </>
  ),
  download: <path {...stroke} d="M12 3v12m-4.5-4.5L12 15l4.5-4.5M4 20h16" />,
  lock: (
    <>
      <rect {...stroke} x="4" y="10" width="16" height="11" rx="2.5" />
      <path {...stroke} d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  wifi: (
    <>
      <path {...stroke} d="M2.5 8.5a15 15 0 0 1 19 0M6 12.5a10 10 0 0 1 12 0M9.5 16.3a5 5 0 0 1 5 0" />
      <circle fill="currentColor" cx="12" cy="20" r="1.1" />
    </>
  ),
  'graduation-cap': (
    <>
      <path {...stroke} d="m12 3 10 5-10 5L2 8l10-5z" />
      <path {...stroke} d="M6 10.5V16c0 2 2.7 4 6 4s6-2 6-4v-5.5M22 8v6" />
    </>
  ),
  'chevron-down': <path {...stroke} d="m6 9 6 6 6-6" />,
  heart: (
    <path
      {...stroke}
      d="M12 20.5S3.5 15 3.5 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.5 3.3C20.5 15 12 20.5 12 20.5z"
    />
  ),
}

export default function Icon({ name, size = 24, className = '', ...rest }) {
  const glyph = paths[name] || paths.sparkles
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`icon ${className}`}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {glyph}
    </svg>
  )
}
