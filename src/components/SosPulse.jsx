/** The keychain-size SafeTag with signal rings spreading out from its SOS button. */
export default function SosPulse() {
  return (
    <div className="sos-pulse" aria-hidden="true">
      <span className="ring" />
      <span className="ring" />
      <span className="ring" />
      <svg className="tag" viewBox="0 0 160 200">
        <circle cx="80" cy="22" r="14" fill="none" stroke="#16181d" strokeWidth="4" />
        <rect x="72" y="32" width="16" height="16" rx="3" fill="#16181d" />
        <circle cx="80" cy="118" r="74" fill="#16181d" />
        <circle cx="80" cy="118" r="70" fill="#22252d" />
        <circle cx="80" cy="118" r="44" fill="#ff3b30" />
        <circle cx="80" cy="118" r="44" fill="url(#shine)" />
        <text x="80" y="126" textAnchor="middle" fontFamily="Archivo, system-ui, sans-serif" fontWeight="800" fontSize="22" fill="#fff">
          SOS
        </text>
        <circle cx="80" cy="178" r="3" fill="#ffc107" />
        <defs>
          <radialGradient id="shine" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
