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
  Diary: "/diary",
  Contact: "/#contact",
  Impact: "/impact",
  Activities: "/activities",
  Projects: "/projects",
  Gallery: "/activities#gallery",
  Donate: "/#partner",
  Volunteer: "/volunteer",
  "Refer a School": "/recommend",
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
    // 071 184 5571, in international format for wa.me.
    href: "https://wa.me/94711845571",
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
        {/* Closing sign-off: the brand line, set large, and where to follow along */}
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-white/10 pb-14 sm:pb-16 lg:flex-row lg:items-end lg:justify-between">
            <p className="h-display max-w-3xl text-[clamp(2.25rem,4.4vw,3.5rem)] text-white">
              {t.footer.ctaPre}
              <span className="font-serif italic text-brand-yellow">
                {t.footer.ctaAccent}
              </span>
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-white/65">{t.footer.follow}</span>
              <div className="flex items-center gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-ink focus-visible:ring-offset-brand-ink"
                  >
                    <s.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 sm:mt-16 sm:grid-cols-3 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="col-span-2 max-w-xs sm:col-span-3 lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-6 text-sm leading-relaxed text-white/65">
              {t.footer.tagline}
            </p>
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

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/70">
            &copy; {new Date().getFullYear()} Sithuwillata Athwelak. {t.footer.credit}{" "}
            <CreditLink href="https://www.linkedin.com/in/shabir-jawahir/">Shabir</CreditLink>{" "}
            {t.footer.creditAnd}{" "}
            <CreditLink href="https://www.linkedin.com/in/suha-munthasir-5ba182293/">Suha</CreditLink>.
          </p>
          <p className="text-xs text-white/60">
            {t.logo.sub}
          </p>
        </div>
      </div>
    </footer>
  );
}

function CreditLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${children} on LinkedIn`}
      className="link-underline font-semibold text-white/85 transition-colors hover:text-brand-yellow focus-visible:ring-offset-brand-ink"
    >
      {children}
    </a>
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
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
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
