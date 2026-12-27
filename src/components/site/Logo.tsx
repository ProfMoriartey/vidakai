// The mark: a V and a K sharing one stroke, in three pieces. Also in public/icon.svg and the share image.
export const MARK_VIEWBOX = "0 17 256 220";
export const MARK = [
  "M5 76H77.5L41 139Z",
  "M130 22H208.5L91 229L52 160Z",
  "M135 159.5H170C208 159.5 236 194 249.5 231H172Z",
];

/** The mark in the colour of the text around it. Hovering the link it sits in draws the two outer pieces in against the stroke. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`} aria-hidden="true">
      <svg viewBox={MARK_VIEWBOX} className="logo-mark">
        {MARK.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}
