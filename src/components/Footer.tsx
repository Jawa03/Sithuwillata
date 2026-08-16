import { Link } from "react-router-dom";
import Logo from "./Logo";
import Reveal from "./Reveal";
import { useLanguage } from "../i18n";
import { useDonateModal } from "./DonateModal";

/** Footer links that ask for money open the bank transfer sheet instead. */
const DONATE_LINKS = new Set(["Donate", "Sponsor Supplies"]);

/** Maps footer link labels to their route or in-page anchor. */
const LINK_MAP: Record<string, string> = {
  "About Us": "/about",
  Team: "/about",
  Contact: "/#contact",
  Impact: "/impact",
  Projects: "/projects",
  Gallery: "/gallery",
  Stories: "/impact",
  Donate: "/#partner",
  Volunteer: "/#partner",
  "Sponsor Supplies": "/#partner",
  "Partner With Us": "/#partner",
};

const SOCIALS = [
  { name: "Instagram", icon: InstagramIcon },
  { name: "Facebook", icon: FacebookIcon },
  { name: "TikTok", icon: TikTokIcon },
  { name: "YouTube", icon: YouTubeIcon },
];

export default function Footer() {
  const { t } = useLanguage();
  const openDonateModal = useDonateModal();
  return (
    <footer
      id="contact"
      className="scroll-mt-24 wash-dark text-white"
    >
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo variant="light" />
            <p className="mt-6 text-sm leading-relaxed text-white/65">
              {t.footer.tagline}
            </p>
            <div className="mt-7 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all duration-300 hover:bg-brand-yellow hover:text-brand-ink focus-visible:ring-offset-brand-ink"
                >
                  <s.icon />
                </a>
              ))}
            </div>
          </div>

          {t.footer.columns.map((col) => (
            <Reveal key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-yellow">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {col.links.map((link) => (
                  <li key={link}>
                    {DONATE_LINKS.has(link) ? (
                      <button
                        onClick={openDonateModal}
                        className="group inline-flex items-center gap-2 rounded-sm text-sm text-white/70 transition-colors hover:text-white focus-visible:ring-offset-brand-ink"
                      >
                        {link}
                      </button>
                    ) : (
                      <Link
                        to={LINK_MAP[link] ?? "/"}
                        className="group inline-flex items-center gap-2 rounded-sm text-sm text-white/70 transition-colors hover:text-white focus-visible:ring-offset-brand-ink"
                      >
                        {link}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/70">
            &copy; {new Date().getFullYear()} Sithuwillata Athwalak.{" "}
            {t.footer.madeWith}{" "}
            <Link to="/admin" className="transition-colors hover:text-white/80">
              Admin
            </Link>
          </p>
          <p className="text-xs text-white/60">
            {t.logo.sub}
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ----------------------------- social icons ----------------------------- */
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v6h3v-6h2.5l.5-3H13v-2c0-.6.4-1 1-1z" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 3c.3 2.2 1.6 3.7 3.8 3.9V10c-1.4 0-2.7-.4-3.8-1.1v5.6c0 3.2-2.4 5.5-5.4 5.5-2.9 0-5.1-2.3-5.1-5.1 0-3 2.5-5.2 5.7-4.9v3.1c-.4-.1-.8-.2-1.2-.2-1.2 0-2.2 1-2.2 2.1 0 1.2 1 2.1 2.1 2.1 1.3 0 2.3-1 2.3-2.6V3H16z" />
    </svg>
  );
}
function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.6 8.2c-.2-1.1-.9-1.8-2-2C17.8 6 12 6 12 6s-5.8 0-7.6.2c-1.1.2-1.8.9-2 2C2.2 9.9 2.2 12 2.2 12s0 2.1.2 3.8c.2 1.1.9 1.8 2 2C6.2 18 12 18 12 18s5.8 0 7.6-.2c1.1-.2 1.8-.9 2-2 .2-1.7.2-3.8.2-3.8s0-2.1-.4-3.8zM10 15V9l5 3-5 3z" />
    </svg>
  );
}
