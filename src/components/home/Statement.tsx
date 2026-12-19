import { RiseLines } from "~/components/motion/Rise";
import type { StatementLine } from "~/i18n/dictionaries";

/**
 * A big statement in capitals; the small linking words sit in the gaps at a tenth of the
 * size. Each line is written out so the composition holds on every screen.
 */
export default function Statement({
  lines,
  label,
  className = "",
}: {
  lines: StatementLine[];
  label: string;
  className?: string;
}) {
  return (
    <RiseLines
      as="p"
      className={`display statement ${className}`}
      lineClassName="st-line"
      aria-label={label}
      lines={lines.map((parts, i) => (
        <span key={i} aria-hidden="true">
          {parts.map((part, j) =>
            typeof part === "string" ? (
              <span key={j}>{part}</span>
            ) : (
              <span key={j} className="tiny">
                {part.small}
              </span>
            ),
          )}
        </span>
      ))}
    />
  );
}
