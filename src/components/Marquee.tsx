/**
 * An endless row of big words. Pure CSS: the track holds the list twice and
 * slides left by exactly one copy, so the loop has no seam.
 */
export function Marquee({ items }: { items: string[] }) {
  // Repeat short lists so one copy is always wider than the screen.
  const repeats = Math.max(1, Math.ceil(8 / Math.max(items.length, 1)));
  const copy = Array.from({ length: repeats }, () => items).flat();

  return (
    <div className="marquee">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <ul key={group} className="marquee__group" aria-hidden={group === 1}>
            {copy.map((item, i) => (
              // Past the first run of the list, entries are decoration only.
              <li key={i} className="marquee__item" aria-hidden={i >= items.length}>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
