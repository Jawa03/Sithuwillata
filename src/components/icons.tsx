/**
 * Shared inline SVG icons: single source of truth for the whole site.
 *
 * One drawing system, applied to every glyph:
 *   - 24x24 grid, drawn on the same optical margins
 *   - a single 1.5 stroke weight, round caps and joins
 *   - outlines only, no fills, so nothing shouts louder than its neighbour
 *
 * Consistency in grid and weight is what makes a set read as drawn rather
 * than collected. Add new icons to the same rules or the set stops cohering.
 */

type IconProps = { className?: string; size?: number };

const stroked = (size: number) =>
  ({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }) as const;

export function ArrowRight({ className = "", size = 18 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <path d="M4 12h15M13.5 5.5 20 12l-6.5 6.5" />
    </svg>
  );
}

/** Donate. */
export function Heart({ className = "", size = 24 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <path d="M12 20.1C6.4 16 3.6 12.9 3.6 9.6A4.6 4.6 0 0 1 8.2 5c1.6 0 3 .8 3.8 2.1A4.6 4.6 0 0 1 15.8 5a4.6 4.6 0 0 1 4.6 4.6c0 3.3-2.8 6.4-8.4 10.5Z" />
    </svg>
  );
}

/** Volunteer: an open hand, offered. */
export function Hand({ className = "", size = 24 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <path d="M9 12V5.8a1.75 1.75 0 1 1 3.5 0V11" />
      <path d="M12.5 11V4.8a1.75 1.75 0 1 1 3.5 0V11" />
      <path d="M16 11.5V7.3a1.75 1.75 0 1 1 3.5 0v6.4a6.5 6.5 0 0 1-6.5 6.5h-.6a5.5 5.5 0 0 1-4.5-2.3l-3-4.2a1.75 1.75 0 0 1 2.7-2.2L9 13.2" />
    </svg>
  );
}

/** Learning and school supplies. */
export function Book({ className = "", size = 24 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <path d="M12 7.2v12.6" />
      <path d="M12 7.2C10.5 5.8 8.4 5.1 5.9 5.1H3.6v12h2.5c2.3 0 4.4.7 5.9 2" />
      <path d="M12 7.2c1.5-1.4 3.6-2.1 6.1-2.1h2.3v12h-2.5c-2.3 0-4.4.7-5.9 2" />
    </svg>
  );
}

/** Community and partners. */
export function Users({ className = "", size = 24 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <circle cx="9.2" cy="8.2" r="3.3" />
      <path d="M3.4 19.6a5.8 5.8 0 0 1 11.6 0" />
      <path d="M16.2 5.4a3.3 3.3 0 0 1 0 5.9" />
      <path d="M17.6 13.9a5.8 5.8 0 0 1 3 5.7" />
    </svg>
  );
}

/** Potential: a seedling breaking ground. */
export function Seed({ className = "", size = 24 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <path d="M12 20.8v-8.2" />
      <path d="M12 13.2c0-3.5 2.7-6.4 6.1-6.4 0 3.5-2.7 6.4-6.1 6.4Z" />
      <path d="M12 16.4c0-2.9-2.2-5.2-5-5.2 0 2.9 2.2 5.2 5 5.2Z" />
    </svg>
  );
}

export function MapPin({ className = "", size = 18 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <path d="M12 20.8c4.4-4.2 6.5-7.6 6.5-10.2a6.5 6.5 0 1 0-13 0c0 2.6 2.2 6 6.5 10.2Z" />
      <circle cx="12" cy="10.3" r="2.4" />
    </svg>
  );
}

export function Check({ className = "", size = 18 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <path d="M4.8 12.4 9.6 17.2 19.2 6.8" />
    </svg>
  );
}

export function Bank({ className = "", size = 24 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <path d="M3.4 9.8 12 4.6l8.6 5.2" />
      <path d="M5.9 12.2v6.1M10 12.2v6.1M14 12.2v6.1M18.1 12.2v6.1" />
      <path d="M3.4 20.6h17.2" />
    </svg>
  );
}

export function Copy({ className = "", size = 18 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <rect x="9.2" y="9.2" width="11.2" height="11.2" rx="2.6" />
      <path d="M15.6 9.2V6.6a2.6 2.6 0 0 0-2.6-2.6H6.2a2.6 2.6 0 0 0-2.6 2.6V13a2.6 2.6 0 0 0 2.6 2.6h2.6" />
    </svg>
  );
}

export function Chevron({
  className = "",
  size = 14,
  open = false,
}: IconProps & { open?: boolean }) {
  return (
    <svg
      {...stroked(size)}
      className={`${className} transition-transform duration-300 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="M5.75 8.75 12 15l6.25-6.25" />
    </svg>
  );
}

export function Close({ className = "", size = 24 }: IconProps) {
  return (
    <svg {...stroked(size)} className={className}>
      <path d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6" />
    </svg>
  );
}

/**
 * The one deliberate exception to the outline rule: a quotation mark is a
 * typographic glyph, not a pictogram, so it is set solid like the letterform
 * it stands in for.
 */
export function Quote({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M4.6 18.4v-4.7c0-4.2 2.1-7 6-8.1l.8 2.4c-2.2.8-3.4 2.1-3.5 4h2.9v6.4H4.6Zm9 0v-4.7c0-4.2 2.1-7 6-8.1l.8 2.4c-2.2.8-3.4 2.1-3.5 4h2.9v6.4h-6.2Z" />
    </svg>
  );
}
