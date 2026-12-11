import { useEffect, useRef, useState } from 'react';

const STEPS = [
  ['You press', 'On the keychain SafeTag, or the SOS button in the app. Press twice for an alarm, or hold for three seconds for a silent alert.'],
  ['SafeTag sends', 'The alert and your GPS position reach our server over the mobile network in about two seconds. No phone needed for the wearable.'],
  ['Contacts are alerted', 'Their phones ring like a call and open a live map that follows you as you move.'],
  ['It keeps trying', "If the first person doesn't respond, the next person in your list is alerted, and so on, until someone does."],
];

function ScreenPress() {
  return (
    <div className="scr scr-press">
      <p className="scr-top">SafeTag</p>
      <div className="scr-sos">
        <span />
        <span />
        <b>SOS</b>
      </div>
      <p className="scr-hint"><b>Hold 3 s</b> silent SOS</p>
      <p className="scr-hint"><b>Double-tap</b> SOS with alarm</p>
    </div>
  );
}

function ScreenSend() {
  return (
    <div className="scr scr-send">
      <p className="scr-top">SOS sent</p>
      <div className="scr-mini-map">
        <i />
      </div>
      <ul className="scr-list">
        <li><span className="ok">✓</span> Location attached, ±5 m</li>
        <li><span className="ok">✓</span> Alert delivered</li>
        <li><span className="dot" /> Sharing live location</li>
      </ul>
      <div className="scr-bar"><i /></div>
    </div>
  );
}

function ScreenAlert() {
  return (
    <div className="scr scr-alert">
      <p className="scr-top">Incoming SafeTag SOS</p>
      <div className="scr-avatar">
        <span />
        <b>S</b>
      </div>
      <p className="scr-name">Sara needs help</p>
      <p className="scr-sub">Audible SOS · 2 s ago</p>
      <div className="scr-btn">Open live map</div>
    </div>
  );
}

function ScreenEscalate() {
  return (
    <div className="scr scr-escalate">
      <p className="scr-top">Alerting contacts</p>
      <ul className="scr-queue">
        <li className="missed"><b>1</b> Mum <em>No answer</em></li>
        <li className="ringing"><b>2</b> Ali <em>Ringing</em></li>
        <li><b>3</b> Zainab <em>Next</em></li>
      </ul>
      <p className="scr-hint">Everyone can see your location during an SOS.</p>
    </div>
  );
}

const SCREENS = [ScreenPress, ScreenSend, ScreenAlert, ScreenEscalate];

/** The four steps scroll past a phone that stays in place; its screen follows the step in view. */
export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const items = useRef([]);

  useEffect(() => {
    // Phones: no scroll-driven story; the screen cycles through the steps by itself.
    if (window.matchMedia('(max-width: 860px)').matches) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
      const t = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 3200);
      return () => clearInterval(t);
    }
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.step));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="story">
      <div className="story-phone" aria-hidden="true">
        <div className="phone">
          <div className="phone-notch" />
          {SCREENS.map((Screen, i) => (
            <div key={i} className={i === active ? 'phone-screen on' : 'phone-screen'}>
              <Screen />
            </div>
          ))}
        </div>
        <ol className="story-dots">
          {STEPS.map(([t], i) => <li key={t} className={i === active ? 'on' : ''} />)}
        </ol>
      </div>
      <ol className="story-steps">
        {STEPS.map(([title, text], i) => (
          <li
            key={title}
            data-step={i}
            ref={(el) => { items.current[i] = el; }}
            className={i === active ? 'on' : ''}
          >
            <span className="story-num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
