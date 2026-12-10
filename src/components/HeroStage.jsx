import SosPulse from './SosPulse.jsx';

/** The hero visual: the keychain SafeTag inside a radar sweep, with live status cards floating around it.
 *  Purely decorative; the text beside it says the same things. */
export default function HeroStage() {
  return (
    <div className="stage" aria-hidden="true">
      <div className="radar">
        <span className="radar-ring r1" />
        <span className="radar-ring r2" />
        <span className="radar-ring r3" />
        <span className="radar-sweep" />
      </div>
      <div className="stage-device">
        <SosPulse />
      </div>

      <div className="float-card fc-sos">
        <span className="fc-icon red">SOS</span>
        <div>
          <b>SOS sent</b>
          <small>3 contacts alerted · 2 s</small>
        </div>
      </div>

      <div className="float-card fc-live">
        <div className="fc-row">
          <span className="live-dot" />
          <b>Live location</b>
        </div>
        <svg viewBox="0 0 160 60" className="fc-route">
          <path d="M6 52 C 30 50, 34 22, 62 26 S 98 46, 118 24 S 146 10, 154 8" />
          <circle cx="154" cy="8" r="5" />
        </svg>
        <small>Updated just now · ±5 m</small>
      </div>

      <div className="float-card fc-contact">
        <span className="fc-avatar">A</span>
        <div>
          <b>Ali is on the way</b>
          <small>Following you on the map</small>
        </div>
      </div>

      <div className="float-card fc-gps">
        <span className="fc-icon yellow">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /><circle cx="12" cy="12" r="7" fill="none" /></svg>
        </span>
        <div>
          <b>Own GPS + SIM</b>
          <small>Works without your phone</small>
        </div>
      </div>
    </div>
  );
}
