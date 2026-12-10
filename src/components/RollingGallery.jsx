import { useState } from 'react';

const SHOTS = [
  ['home', 'Home: the SOS button and your SafeTag status'],
  ['zones', 'Safe zones: home and university on a map'],
  ['contacts', 'Trusted contacts, in the order they are alerted'],
  ['alerts', 'Alert history, with recordings from each SOS'],
  ['device', 'Settings: what each press of the button does'],
];

/** App screenshots on a slowly turning drum. Hover or press Pause to stop it; reduced motion lays them flat. */
export default function RollingGallery() {
  const [paused, setPaused] = useState(false);
  const step = 360 / SHOTS.length;
  return (
    <div className={paused ? 'drum-stage paused' : 'drum-stage'}>
      <div className="drum" style={{ '--n': SHOTS.length }}>
        {SHOTS.map(([file, caption], i) => (
          <figure key={file} className="drum-face" style={{ '--a': `${i * step}deg` }}>
            <img src={`/img/app/${file}.jpg`} alt={caption} width="540" height="1170" loading="lazy" />
          </figure>
        ))}
      </div>
      <button type="button" className="drum-toggle" onClick={() => setPaused((p) => !p)}>
        {paused ? 'Play' : 'Pause'}
      </button>
    </div>
  );
}
