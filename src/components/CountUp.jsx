import { useEffect, useState } from 'react';
import { prefersReducedMotion, useInView } from '../hooks.js';

/** A number that counts up from zero the first time it scrolls into view. */
export default function CountUp({ to, duration = 1400 }) {
  const [ref, seen] = useInView({ threshold: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!seen) return undefined;
    if (prefersReducedMotion()) {
      setValue(to);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * to));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, to, duration]);

  return (
    <span ref={ref} aria-label={String(to)}>
      <span aria-hidden="true">{value}</span>
    </span>
  );
}
