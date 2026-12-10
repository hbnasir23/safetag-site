import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks.js';

// A made-up neighbourhood: the walk home from campus. Coordinates are in the SVG's own units.
const ROUTE =
  'M80 372 L80 262 Q80 244 98 244 L262 244 Q280 244 280 226 L280 128 Q280 110 298 110 L432 110 Q450 110 450 92 L450 70';
const ROADS_H = [70, 110, 176, 244, 316, 372];
const ROADS_V = [80, 170, 280, 360, 450, 540];
const TRIP_MS = 7000;
const HOLD_MS = 2200;

/** A map where the route draws itself and a pin follows it, like a contact watching you walk home. */
export default function RouteMap() {
  const box = useRef(null);
  const path = useRef(null);
  const pin = useRef(null);
  const clock = useRef(null);

  useEffect(() => {
    const p = path.current;
    const total = p.getTotalLength();
    const place = (t) => {
      p.style.strokeDashoffset = String(1 - t);
      const pt = p.getPointAtLength(t * total);
      pin.current.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
      if (clock.current) {
        const mins = Math.max(1, Math.round(12 * (1 - t)));
        clock.current.textContent = t >= 1 ? 'Arrived home' : `Home in ${mins} min`;
      }
    };

    if (prefersReducedMotion()) {
      place(1);
      return undefined;
    }
    place(0);

    let visible = false;
    let frame = 0;
    let started = 0;
    const loop = (now) => {
      if (!started) started = now;
      const elapsed = (now - started) % (TRIP_MS + HOLD_MS);
      place(Math.min(1, elapsed / TRIP_MS));
      frame = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) {
        visible = true;
        started = 0;
        frame = requestAnimationFrame(loop);
      } else if (!e.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(frame);
      }
    }, { threshold: 0.3 });
    io.observe(box.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="route-map" ref={box}>
      <svg viewBox="0 0 620 420" role="img" aria-label="A map showing a route from campus to home, with a pin moving along it">
        <rect width="620" height="420" fill="#eae6dc" />
        <path d="M0 0h620v40c-60 14-120 6-190 18S300 60 240 50 100 30 0 44z" fill="#cfe0ea" />
        <rect x="372" y="186" width="66" height="48" rx="6" fill="#d5e5cc" />
        <rect x="190" y="326" width="76" height="34" rx="6" fill="#d5e5cc" />
        <g stroke="#fbfaf7" strokeLinecap="round">
          {ROADS_H.map((y) => <line key={`h${y}`} x1="0" x2="620" y1={y} y2={y} strokeWidth={y === 244 ? 14 : 9} />)}
          {ROADS_V.map((x) => <line key={`v${x}`} x1={x} x2={x} y1="40" y2="420" strokeWidth={x === 280 ? 14 : 9} />)}
        </g>
        {/* The 25-metre zone either side of the planned route. */}
        <path d={ROUTE} fill="none" stroke="#ffc107" strokeOpacity="0.18" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
        <path d={ROUTE} fill="none" stroke="#16181d" strokeOpacity="0.25" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
        <path
          ref={path}
          d={ROUTE}
          pathLength="1"
          fill="none"
          stroke="#16181d"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
        <g transform="translate(80 372)">
          <circle r="12" fill="#fbfaf7" stroke="#16181d" strokeWidth="3" />
          <text y="34" textAnchor="middle" className="map-label">Campus</text>
        </g>
        <g transform="translate(450 70)">
          <circle r="44" fill="#2e7d32" fillOpacity="0.1" stroke="#2e7d32" strokeOpacity="0.5" strokeDasharray="4 5" />
          <rect x="-13" y="-13" width="26" height="26" rx="6" fill="#2e7d32" />
          <path d="M-6 3v-5l6-5 6 5v5" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="54" y="5" className="map-label">Home, safe zone</text>
        </g>
        <g ref={pin} transform="translate(80 372)">
          <circle className="pin-halo" r="12" fill="#ffc107" />
          <circle r="11" fill="#ffc107" stroke="#16181d" strokeWidth="3" />
          <circle r="3.5" fill="#16181d" />
        </g>
      </svg>
      <div className="map-chip top">
        <span className="live-dot" /> Live · updated 2 s ago
      </div>
      <div className="map-chip bottom">
        <b>Sara</b>
        <span ref={clock}>Home in 12 min</span>
      </div>
    </div>
  );
}
