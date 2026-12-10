/** A strip of words that scrolls sideways forever. The list is drawn twice so the loop has no gap;
 *  the copy is hidden from screen readers. Pauses on hover; stands still for reduced motion. */
export default function Marquee({ items, reverse = false, speed = 40, className = '' }) {
  const group = (hidden) => (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
  return (
    <div
      className={`marquee ${reverse ? 'reverse' : ''} ${className}`}
      style={{ '--marquee-time': `${speed}s` }}
    >
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
