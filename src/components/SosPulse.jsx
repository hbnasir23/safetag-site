/** The keychain-size SafeTag with signal rings spreading out from its SOS button. */
export default function SosPulse() {
  return (
    <div className="sos-pulse" aria-hidden="true">
      <span className="ring" />
      <span className="ring" />
      <span className="ring" />
      <svg className="tag" viewBox="0 0 160 200">
        <defs>
          <radialGradient id="shine" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a3f4a" />
            <stop offset="1" stopColor="#1b1e24" />
          </linearGradient>
        </defs>
        <circle cx="80" cy="22" r="14" fill="none" stroke="#c9ced8" strokeWidth="4" />
        <rect x="72" y="32" width="16" height="16" rx="3" fill="#8b92a0" />
        <circle cx="80" cy="118" r="74" fill="url(#body)" stroke="#5a606c" strokeWidth="1.5" />
        <circle cx="80" cy="118" r="60" fill="#14161b" />
        <circle cx="80" cy="118" r="48" fill="#ff3b30" />
        <circle cx="80" cy="118" r="48" fill="url(#shine)" />
        <text x="80" y="127" textAnchor="middle" fontFamily="Archivo, system-ui, sans-serif" fontWeight="800" fontSize="24" fill="#fff">
          SOS
        </text>
        <circle cx="80" cy="182" r="3.5" fill="#ffc107" />
      </svg>
    </div>
  );
}
