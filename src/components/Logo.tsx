/**
 * Brand logo for Sithuwillata Athwalak.
 *
 * Uses the official logo mark (two cupping hands) from /public/images, paired
 * with the English wordmark for a clean horizontal lockup. On dark backgrounds
 * the mark sits on a soft badge so the charcoal hand stays legible.
 */

import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";

type LogoProps = {
  /** "light" = for dark backgrounds (footer). "dark" = for light backgrounds. */
  variant?: "light" | "dark";
  /** Show the text wordmark next to the mark. */
  showText?: boolean;
  className?: string;
};

export default function Logo({
  variant = "dark",
  showText = true,
  className = "",
}: LogoProps) {
  const { t } = useLanguage();
  const titleColor = variant === "light" ? "text-white" : "text-brand-charcoal";
  const subColor =
    variant === "light" ? "text-white/70" : "text-brand-charcoal/60";

  return (
    <Link
      to="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label="Sithuwillata Athwalak home"
    >
      <span
        className={`flex shrink-0 items-center justify-center transition-transform duration-500 ease-out-expo group-hover:-rotate-6 ${
          variant === "light"
            ? "h-11 w-11 rounded-2xl bg-white p-1.5 shadow-soft"
            : ""
        }`}
      >
        <img
          src="/images/logo-mark.png"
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
            className={`text-lg font-extrabold tracking-tight ${titleColor}`}
          >
            {t.logo.title}
          </span>
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${subColor}`}
          >
            {t.logo.sub}
          </span>
        </span>
      )}
    </Link>
  );
}
