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
  Volunteer: "/volunteer",
  "Sponsor Supplies": "/#partner",
  "Partner With Us": "/#partner",
};

const SOCIALS = [
  {
    name: "Instagram",
    icon: InstagramIcon,
    href: "https://www.instagram.com/sithuwillata_athwalak?igsh=MWljdGo1aHdiNXQ0cQ==",
  },
  {
    name: "Facebook",
    icon: FacebookIcon,
    href: "https://web.facebook.com/Togetherforonepurpose/?_rdc=1&_rdr#",
  },
  {
    name: "WhatsApp",
    icon: WhatsAppIcon,
    href: "https://wa.me/94767788238",
  },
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
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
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
function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18.2c-1.3 0-2.6-.3-3.7-1l-.3-.2-2.9.8.8-2.8-.2-.3A8.3 8.3 0 1 1 12 20.2zm4.7-6c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.6.1l-.7.8c-.1.1-.2.2-.4.1-.2-.1-.8-.3-1.4-.9a5.5 5.5 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.4l.3-.4c.1-.1.1-.3.2-.4.1-.1 0-.3 0-.4l-.6-1.5c-.2-.4-.3-.4-.5-.4h-.4c-.1 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.1 1.5 2.5 3.9 3.5.6.2 1 .4 1.4.5.6.2 1.1.2 1.5.1.5-.1 1.3-.6 1.5-1.1.2-.5.2-1 .2-1.1 0-.1-.1-.2-.3-.3z" />
    </svg>
  );
}
