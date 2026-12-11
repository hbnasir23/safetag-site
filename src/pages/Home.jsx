import CountUp from '../components/CountUp.jsx';
import DeviceDrawing from '../components/DeviceDrawing.jsx';
import Faq from '../components/Faq.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import Marquee from '../components/Marquee.jsx';
import RollingGallery from '../components/RollingGallery.jsx';
import RouteMap from '../components/RouteMap.jsx';
import HeroStage from '../components/HeroStage.jsx';
import { usePageTitle, useReveal } from '../hooks.js';

const NUMBERS = [
  [1, 'press', 'to send an SOS and your location'],
  [3, 'seconds', 'hold for a silent SOS'],
  [45, 'seconds', 'off your route before contacts are told'],
  [25, 'metres', 'the tightest route alert zone'],
];

const AUDIENCES = ['Students', 'Delivery riders', 'Commuters', 'Field workers', 'Elderly parents', 'Children', 'Night-shift staff', 'Solo travellers'];
const CREDITS = ['NED University of Engineering & Technology', 'Ignite SPARK: concept approved', 'Built and tested in Karachi', 'Final-year engineering project'];

const SPECS = [
  ['Own SIM', 'Sends alerts, and can call your contacts, with no phone involved.'],
  ['Built-in GPS', 'Reports its position every few seconds during an alert or a journey.'],
  ['Microphone', 'Your contacts can hear what is happening. There is no speaker, so nobody near you hears them.'],
  ['Buzzer', 'A loud alarm for the audible SOS, and a short buzz if you drift off your route.'],
  ['One button', 'Large enough to find by feel in a pocket.'],
];

const QUESTIONS = [
  {
    q: 'Do I need the wearable to use SafeTag?',
    a: "No. The app turns your phone into the SafeTag, and nearly everything on this page works that way today. The wearable is for when you can't use your phone.",
  },
  {
    q: 'Is there an iPhone version?',
    a: 'Not yet. The iPhone app is in development. For now SafeTag is for Android.',
  },
  {
    q: 'Who can see my location?',
    a: 'Only the trusted contacts you add, and only what you allow each of them. During an SOS every contact can see where you are.',
  },
  {
    q: 'Should I rely on this in a real emergency?',
    a: 'Not as your only way to get help. SafeTag is a student project in testing. Use it alongside calling your local emergency services, not in place of them.',
  },
  {
    q: 'Can I try the app?',
    a: 'The app is in private testing and is not available to download. If you would like to help us test it, send us a message from the Contact page.',
  },
];

/** A photograph beside a block of text; `flip` puts the photo on the right. */
function Row({ photo, alt, flip = false, kicker, title, children }) {
  return (
    <div className={flip ? 'row flip reveal' : 'row reveal'}>
      <div className="row-photo">
        <img src={photo} alt={alt} width="1200" height="800" loading="lazy" />
      </div>
      <div>
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

export default function Home() {
  usePageTitle('SafeTag: help, one press away');
  useReveal();

  return (
    <>
      <section className="hero">
        <svg className="hero-map" aria-hidden="true" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice">
          <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="10" strokeLinecap="round">
            <path d="M-20 150H1460M-20 330H1460M-20 520H1460M-20 700H1460" />
            <path d="M160 -20V840M420 -20V840M700 -20V840M960 -20V840M1230 -20V840" />
            <path d="M-20 780L560 -20M900 840L1460 260" strokeWidth="14" />
          </g>
          <path
            className="hero-route"
            d="M700 860 L700 700 L960 700 L960 520 L1230 520 L1230 150 L1460 150"
            pathLength="1"
          />
        </svg>
        <div className="wrap">
          <div className="hero-copy">
            <p className="hero-pill">
              <span className="live-dot" /> Keychain-size GPS tracker with a built-in SOS button
            </p>
            <h1>
              Help, <em>one press</em> away.
            </h1>
            <p className="lead">
              SafeTag shares your live location with the people you trust and, with one press, sends them an SOS.
              No unlocking your phone, no typing, no explaining where you are.
            </p>
            <div className="actions">
              <a className="button" href="#how">
                See how it works
              </a>
              <a className="button ghost" href="#watch">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                Watch the film
              </a>
            </div>
            <ul className="hero-facts">
              <li><b>Own SIM</b> no phone needed</li>
              <li><b>Live GPS</b> every few seconds</li>
              <li><b>Silent SOS</b> hold for 3 s</li>
            </ul>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="numbers-section">
        <div className="wrap">
          <div className="numbers">
            {NUMBERS.map(([n, unit, label]) => (
              <div key={label}>
                <b>
                  <CountUp to={n} /> {unit}
                </b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="marquee-band" aria-label="Made for">
        <Marquee items={AUDIENCES} speed={38} />
      </div>

      <section id="how" className="tint">
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h2>From one press to people on their way.</h2>
          <HowItWorks />
        </div>
      </section>

      <section id="tracking">
        <div className="wrap">
          <div className="row flip track-row reveal">
            <div className="row-photo">
              <RouteMap />
            </div>
            <div>
              <p className="kicker">Live tracking</p>
              <h2>They see where you are, not where you were.</h2>
              <p>
                SafeTag is a GPS tracker first. Your contacts follow you on a map as you move, with the path you've
                taken, during an SOS or a journey you share. With the wearable, a contact you've allowed can also ask
                it for its position at any time.
              </p>
              <ul>
                <li>
                  <strong>Plan a route</strong> and contacts are told if you leave it for 45 seconds.
                </li>
                <li>
                  <strong>Safe zones</strong> like home and university send a quiet notice when you arrive or leave.
                </li>
                <li>
                  <strong>Its own GPS and SIM</strong>, so the wearable keeps reporting when your phone can't.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Row
            photo="/img/night.jpg"
            alt="A person walking alone down a lit street at night"
            kicker="SOS"
            title="Loud when you want attention. Silent when you don't."
          >
            <p>
              Some situations call for noise. Others get worse if anyone notices you asking for help. SafeTag has one
              button and two ways to press it.
            </p>
            <ul>
              <li>
                <strong>Press twice</strong> for an alarm that draws attention, plus the alert to your contacts.
              </li>
              <li>
                <strong>Hold for three seconds</strong> for a silent alert. No sound, no light.
              </li>
              <li>
                <strong>Cancel it yourself</strong> the moment you're safe.
              </li>
            </ul>
          </Row>

          <Row
            flip
            photo="/img/campus-walk.jpg"
            alt="Students walking across a campus"
            kicker="Journeys and safe zones"
            title="For the trip home, every day."
          >
            <p>
              Plan a route before you leave, the way you would on a maps app, or record one you take often. If you
              leave it for 45 seconds, or don't arrive when expected, your contacts are told. Come back to the route
              and the alert closes by itself.
            </p>
            <p>
              Mark places such as home and university as safe zones, and contacts get a quiet notice when you arrive
              or leave.
            </p>
          </Row>

          <Row
            photo="/img/call.jpg"
            alt="A woman smiling while talking on the phone"
            kicker="Trusted contacts"
            title="You decide who knows, and how much."
          >
            <p>
              Invite family and friends with a link. You set the order they're alerted in and what each person may
              see: your location, your journeys, your safe zones. An SOS always reaches everyone.
            </p>
          </Row>
        </div>
      </section>

      <section className="band app-band">
        <div className="wrap">
          <div className="app-head">
            <div>
              <p className="kicker" style={{ color: '#8b92a0' }}>
                The app
              </p>
              <h2>Real screens from the SafeTag app.</h2>
            </div>
            <p className="lead">
              Android today, in private testing. Your phone works as the SafeTag until the wearable arrives.
            </p>
          </div>
          <RollingGallery />
        </div>
      </section>

      <section id="watch" className="band watch-band">
        <div className="wrap">
          <p className="kicker" style={{ color: '#8b92a0' }}>
            Watch
          </p>
          <h2>See what SafeTag does.</h2>
          <div className="videos">
            <figure>
              <video controls preload="none" poster="/video/film-poster.jpg" src="/video/safetag-film.mp4" />
              <figcaption>
                <b>Why SafeTag exists</b>
                <span>One minute. A dramatised film made with AI-generated scenes, using real screens from our app.</span>
              </figcaption>
            </figure>
            <figure>
              <video controls preload="none" poster="/video/explainer-poster.jpg" src="/video/safetag-explainer.mp4" />
              <figcaption>
                <b>How it works</b>
                <span>One minute. From the button press to your family's phone.</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="device" className="tint">
        <div className="wrap">
          <div className="row reveal">
            <div className="device-art">
              <DeviceDrawing />
            </div>
            <div>
              <p className="kicker">The device</p>
              <h2>Works when your phone can't.</h2>
              <p>
                A dead battery, a locked screen, a phone that's been taken or is out of reach. The SafeTag wearable is
                keychain-size, with its own mobile connection and its own GPS, and sits on a key ring or a bag zip.
              </p>
              <p className="status">In development. The app does the same job using your phone today.</p>
              <ul className="spec">
                {SPECS.map(([part, what]) => (
                  <li key={part}>
                    <b>{part}</b>
                    <span>{what}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-band credits" aria-label="Where SafeTag comes from">
        <Marquee items={CREDITS} speed={46} reverse />
      </div>

      <section className="tint">
        <div className="wrap narrow faq">
          <p className="kicker">Questions</p>
          <h2 style={{ marginBottom: 28 }}>Good to know before you try it.</h2>
          <Faq items={QUESTIONS} />
        </div>
      </section>
    </>
  );
}
