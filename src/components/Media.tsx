import Image from "next/image";

type Props = {
  /** Path under /public. When missing, a labelled gradient stands in. */
  src?: string;
  alt: string;
  /** Text on the stand-in gradient. */
  label?: string;
  /** Gradient colours for the stand-in. */
  palette?: [string, string];
  /** Rendered width hint for next/image, e.g. "(min-width: 992px) 40vw, 100vw". */
  sizes?: string;
  /** Set for an image near the top of the page, so it is not lazy-loaded. */
  eager?: boolean;
};

/**
 * Fills its parent with an image, or with a placeholder gradient until one is
 * set in the content files. The parent must be positioned and have a size.
 */
export function Media({ src, alt, label, palette, sizes = "100vw", eager }: Props) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : undefined}
        className="media__img"
      />
    );
  }

  const [from, to] = palette ?? ["#3a3a34", "#d9d6c9"];
  return (
    <div
      className="media__placeholder"
      style={{ background: `linear-gradient(155deg, ${from}, ${to})` }}
      role="img"
      aria-label={alt}
    >
      {label ? <span aria-hidden="true">{label}</span> : null}
    </div>
  );
}
