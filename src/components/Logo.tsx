/**
 * Brand logo for Sithuwillata Athwelak.
 *
 * Uses the official logo mark (two cupping hands) from /public/images, paired
 * with the English wordmark for a clean horizontal lockup. On dark backgrounds
 * the mark sits on a soft badge so the charcoal hand stays legible.
 */

import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";

type LogoProps = {
  /**
   * "dark" = for light backgrounds. "light" = for dark backgrounds, mark on a
   * white badge (footer). "overlay" = for photography, cream mark, no badge.
   */
  variant?: "light" | "dark" | "overlay";
  /** Show the text wordmark next to the mark. */
  showText?: boolean;
  /** Drop the tagline between xl and 2xl, where the full nav row needs the room. */
  compactWithNav?: boolean;
  className?: string;
};

export default function Logo({
  variant = "dark",
  showText = true,
  compactWithNav = false,
  className = "",
}: LogoProps) {
  const { t } = useLanguage();
  const onDark = variant !== "dark";
  const titleColor = onDark ? "text-white" : "text-brand-charcoal";
  const subColor = onDark ? "text-white/70" : "text-brand-charcoal/75";

  return (
    <Link
      to="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label="Sithuwillata Athwelak home"
    >
      <span
        className={`flex shrink-0 items-center justify-center ${
          variant === "light"
            ? "h-11 w-11 rounded-2xl bg-white p-1.5 shadow-soft"
            : ""
        }`}
      >
        <img
          src={variant === "overlay" ? "/images/logo-mark-light.png" : "/images/logo-mark.png"}
          alt=""
          aria-hidden="true"
          width={49}
          height={44}
          className={variant === "light" ? "h-8 w-auto" : "h-10 w-auto"}
        />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-lg font-semibold tracking-tight transition-colors duration-500 ${titleColor}`}
          >
            {t.logo.title}
          </span>
          <span
            className={`mt-1 hidden text-[10px] font-semibold uppercase leading-snug tracking-[0.18em] transition-colors duration-500 sm:block ${
              compactWithNav ? "xl:hidden 2xl:block" : ""
            } ${subColor}`}
          >
            {t.logo.sub}
          </span>
        </span>
      )}
    </Link>
  );
}
