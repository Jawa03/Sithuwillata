import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import { useLanguage } from "../i18n";
import { useDonateModal } from "./DonateModal";
import { Heart, Hand, Book, Users, Chevron, ArrowRight } from "./icons";

// Home has no label: the logo is the way back.
const NAV_HREFS = ["/impact", "/activities", "/projects", "/diary", "/about", "/recommend"];
// Refer a School is set apart as a solid yellow pill, matching Get Involved.
const BUBBLE_HREF = "/recommend";
// Donate and Sponsor School Supplies are money asks and open the bank
// transfer sheet; Volunteer and Partner With Us route to the partner section.
const GET_INVOLVED_ICONS = [Heart, Hand, Book, Users];
const GET_INVOLVED_MONETARY = [true, false, true, false];

export default function Navbar() {
  const { t } = useLanguage();
  const openDonateModal = useDonateModal();
  const navLinks = NAV_HREFS.map((href, i) => ({
    href,
    label: t.nav.links[i].label,
  }));
  const getInvolved = GET_INVOLVED_ICONS.map((Icon, i) => ({
    Icon,
    href: t.nav.getInvolved[i].title === "Volunteer" ? "/volunteer" : "/#partner",
    monetary: GET_INVOLVED_MONETARY[i],
    title: t.nav.getInvolved[i].title,
    desc: t.nav.getInvolved[i].desc,
  }));

  // Reading progress lives in the bar itself, as a yellow rule along its foot.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Pill once the page has moved, or while the mobile menu is open.
  const compact = scrolled || mobileOpen;
  // Every page opens on full-bleed photography, so the resting bar is dark
  // glass that reads as part of the photo until the page moves.
  const overlay = !compact;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!megaOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen, mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-out-expo ${
        compact ? "px-3 pt-3 sm:px-4 sm:pt-4" : "px-0 pt-0"
      }`}
      onMouseLeave={() => setMegaOpen(false)}
    >
      {/*
       * At the top of the page the nav is a plain full-width bar whose content
       * lines up with the page container. Once you scroll, it narrows,
       * drops from the edge and rounds into the floating pill.
       */}
      <div
        className={`mx-auto w-full transition-[max-width] duration-500 ease-out-expo ${
          compact ? "max-w-container" : "max-w-[100vw]"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`relative flex items-center justify-between border backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 ease-out-expo ${
            compact
              ? "h-16 rounded-[2rem] border-brand-charcoal/10 bg-brand-cream/80 pl-5 pr-3 shadow-glass sm:pl-6"
              : `h-20 rounded-none border-transparent px-6 shadow-none sm:px-8 lg:px-[max(3rem,calc((100vw_-_1280px)/2_+_3rem))] ${
                  overlay
                    ? "border-b-white/10 bg-brand-ink/20"
                    : "border-b-brand-charcoal/[0.06] bg-brand-cream/80"
                }`
          }`}
        >
          {/* Page progress, clipped to the bar's own shape */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <motion.span
              style={{ scaleX: progress }}
              className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-brand-yellow"
            />
          </span>

          <Logo variant={overlay ? "overlay" : "dark"} compactWithNav />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 whitespace-nowrap xl:flex">
            {navLinks.map((l) =>
              l.href === BUBBLE_HREF ? (
                <NavLink
                  key={l.label}
                  to={l.href}
                  className={({ isActive }) =>
                    // Same pill as the Get Involved trigger beside it.
                    `ml-1 flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-brand-ink transition-colors duration-300 ${
                      isActive ? "bg-brand-yellow-deep" : "bg-brand-yellow hover:bg-brand-yellow-deep"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ) : (
              <NavLink
                key={l.label}
                to={l.href}
                className={({ isActive }) =>
                  `relative rounded-full px-3 py-2 text-sm font-medium transition-colors duration-500 xl:px-4 ${
                    overlay
                      ? isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                      : isActive
                        ? "text-brand-charcoal"
                        : "text-brand-charcoal/80 hover:text-brand-charcoal"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className={`absolute inset-0 -z-10 rounded-full transition-colors duration-500 ${
                          overlay ? "bg-white/15" : "bg-brand-charcoal/[0.06]"
                        }`}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
              )
            )}

            {/* Get Involved trigger + mega menu */}
            <div className="relative ml-1" onMouseEnter={() => setMegaOpen(true)}>
              <button
                className="flex items-center gap-1.5 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-semibold text-brand-ink transition-colors duration-300 hover:bg-brand-yellow-deep"
                onClick={() => setMegaOpen((v) => !v)}
                aria-expanded={megaOpen}
                aria-haspopup="true"
              >
                {t.nav.cta}
                <Chevron open={megaOpen} />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 top-[calc(100%+16px)] w-[640px] origin-top-right whitespace-normal"
                  >
                    <div className="overflow-hidden rounded-3xl border border-brand-charcoal/5 bg-white/95 p-3 shadow-lift backdrop-blur-xl">
                      <div className="grid grid-cols-2 gap-2">
                        {getInvolved.map((card) => {
                          const content = (
                            <>
                              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-yellow/20 text-brand-ochre transition-colors duration-300 group-hover:bg-brand-yellow group-hover:text-brand-ink">
                                <card.Icon size={20} />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-brand-charcoal">
                                  {card.title}
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-brand-charcoal/75">
                                  {card.desc}
                                </span>
                              </span>
                            </>
                          );
                          return card.monetary ? (
                            <button
                              key={card.title}
                              onClick={() => {
                                setMegaOpen(false);
                                openDonateModal();
                              }}
                              className="group flex items-start gap-3 rounded-2xl p-4 text-left transition-colors hover:bg-brand-cream"
                            >
                              {content}
                            </button>
                          ) : (
                            <Link
                              key={card.title}
                              to={card.href}
                              onClick={() => setMegaOpen(false)}
                              className="group flex items-start gap-3 rounded-2xl p-4 transition-colors hover:bg-brand-cream"
                            >
                              {content}
                            </Link>
                          );
                        })}
                      </div>
                      <div className="mt-2 flex items-center justify-between rounded-2xl bg-brand-charcoal px-5 py-4">
                        <span className="text-sm text-white/90">
                          {t.nav.megaTagline}
                        </span>
                        <button
                          onClick={() => {
                            setMegaOpen(false);
                            openDonateModal();
                          }}
                          className="btn-light !px-5 !py-2 text-xs"
                        >
                          {t.nav.donateNow}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile toggle */}
          <button
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors xl:hidden ${
              overlay ? "text-white hover:bg-white/10" : "text-brand-charcoal hover:bg-brand-charcoal/[0.06]"
            }`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <BurgerIcon open={mobileOpen} />
          </button>
        </motion.div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            id="mobile-menu"
            className="container-x mt-2 !px-0 xl:hidden"
          >
            <div className="overflow-hidden rounded-3xl border border-brand-charcoal/8 bg-white/95 shadow-glass backdrop-blur-xl">
              <div className="flex max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto p-4">
                {navLinks.map((l) => (
                  <NavLink
                    key={l.label}
                    to={l.href}
                        onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      l.href === BUBBLE_HREF
                        ? "btn-primary my-2"
                        : `rounded-2xl px-4 py-3 text-base font-medium transition-colors hover:bg-brand-cream ${
                            isActive
                              ? "bg-brand-cream font-semibold text-brand-charcoal"
                              : "text-brand-charcoal"
                          }`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <p className="px-4 text-xs font-semibold uppercase tracking-widest text-brand-charcoal/60">
                  {t.nav.getInvolvedHeading}
                </p>
                {getInvolved.map((card) => {
                  const content = (
                    <>
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-yellow/20 text-brand-ochre">
                        <card.Icon size={18} />
                      </span>
                      <span className="text-sm font-medium text-brand-charcoal">
                        {card.title}
                      </span>
                    </>
                  );
                  return card.monetary ? (
                    <button
                      key={card.title}
                      onClick={() => {
                        setMobileOpen(false);
                        openDonateModal();
                      }}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-left hover:bg-brand-cream"
                    >
                      {content}
                    </button>
                  ) : (
                    <Link
                      key={card.title}
                      to={card.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-brand-cream"
                    >
                      {content}
                    </Link>
                  );
                })}
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    openDonateModal();
                  }}
                  className="btn-primary mt-4"
                >
                  {t.nav.donateToday}
                  <ArrowRight />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
    >
      {open ? (
        <path d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6" />
      ) : (
        <path d="M4 7.5h16M4 12h16M4 16.5h10" />
      )}
    </svg>
  );
}
