import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../i18n";
import { useContent, useContentLoaded } from "../content";
import { EASE } from "./Motion";
import { DrawnTick, Field, Honeypot, SelectField, TextAreaField, useFormSubmit } from "./Forms";
import { ArrowRight, Check, Close } from "./icons";

/*
 * The arrival pop-up: announces the next project (December) and takes a
 * short school referral on the spot. Submissions post as the "refer" form
 * and are emailed to the team like every other form.
 *
 * It opens once per visit, never again after a referral is sent, and never
 * on the full Refer a School page. Its wording, and whether it shows at
 * all, are edited in /admin (Pop-up tab).
 */

const SESSION_KEY = "refer-popup-dismissed";
const SENT_KEY = "refer-popup-sent";
const OPEN_DELAY_MS = 1200;

const ReferPopupContext = createContext<() => void>(() => {});

/** Opens the referral pop-up from anywhere (e.g. the Projects teaser). */
export function useReferPopup() {
  return useContext(ReferPopupContext);
}

function readFlag(storage: "session" | "local", key: string) {
  try {
    return (storage === "session" ? sessionStorage : localStorage).getItem(key) === "1";
  } catch {
    return false;
  }
}
function writeFlag(storage: "session" | "local", key: string) {
  try {
    (storage === "session" ? sessionStorage : localStorage).setItem(key, "1");
  } catch {
    /* Private mode or blocked storage: the pop-up may show again, harmlessly. */
  }
}

export function ReferPopupProvider({ children }: { children: ReactNode }) {
  const { announcement } = useContent();
  const loaded = useContentLoaded();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [armed, setArmed] = useState(false);
  const decided = useRef(false);

  // Decide once, after the CMS settings arrive, whether to open on arrival.
  useEffect(() => {
    if (!loaded || decided.current) return;
    decided.current = true;
    if (!announcement.enabled || pathname === "/recommend") return;
    if (readFlag("session", SESSION_KEY) || readFlag("local", SENT_KEY)) return;
    setArmed(true);
  }, [loaded, announcement.enabled, pathname]);

  // The timer is separate so StrictMode's effect replay re-arms it.
  useEffect(() => {
    if (!armed) return;
    const timer = window.setTimeout(() => {
      setOpen(true);
      setArmed(false);
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [armed]);

  const close = useCallback(() => {
    setOpen(false);
    writeFlag("session", SESSION_KEY);
  }, []);

  return (
    <ReferPopupContext.Provider value={() => setOpen(true)}>
      {children}
      <ReferModal open={open} onClose={close} />
    </ReferPopupContext.Provider>
  );
}

function ReferModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const { announcement } = useContent();
  const r = t.referPopup;
  const districts = t.recommendPage.options.district;
  const { status, error, onSubmit } = useFormSubmit("refer");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (status === "sent") writeFlag("local", SENT_KEY);
  }, [status]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[90] flex items-end justify-center bg-brand-ink/70 backdrop-blur-md sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="refer-popup-title"
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 48 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            // Focused on open for screen readers; no ring on the panel itself.
            className="relative grid max-h-[94svh] w-full max-w-5xl overflow-y-auto rounded-t-[2rem] bg-brand-cream shadow-[0_40px_120px_rgba(0,0,0,0.45)] outline-none focus-visible:ring-0 focus-visible:ring-offset-0 sm:rounded-[2rem] md:max-h-[88svh] md:grid-cols-[0.9fr_1.1fr] md:overflow-hidden"
          >
            {/* Close sits above both halves, so it is always clickable. */}
            <button
              type="button"
              onClick={onClose}
              aria-label={r.closeLabel}
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-charcoal shadow-soft transition-colors hover:bg-brand-cream focus-visible:ring-offset-white"
            >
              <Close size={20} />
            </button>

            {/* Announcement: real photo, darkened, with the message over it */}
            <aside className="relative flex min-h-[260px] flex-col justify-end overflow-hidden bg-brand-ink p-7 text-white sm:min-h-[300px] sm:p-9 md:min-h-0">
              {announcement.image && (
                <img
                  src={announcement.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: "center 40%" }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/70 to-brand-ink/20" />
              <div className="relative">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-ink"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-ink" />
                  {announcement.eyebrow}
                </motion.p>
                <motion.h2
                  id="refer-popup-title"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
                  className="h-display mt-5 text-[clamp(1.85rem,3.4vw,2.75rem)] text-white"
                >
                  {announcement.title}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
                  className="mt-4 max-w-sm text-pretty text-[15px] leading-relaxed text-white/80"
                >
                  {announcement.body}
                </motion.p>
                <p className="mt-6 hidden items-center gap-2 border-t border-white/15 pt-5 text-xs text-white/65 md:flex">
                  <Check size={14} className="text-brand-yellow" />
                  {r.trust}
                </p>
              </div>
            </aside>

            {/* The form */}
            <div className="relative p-7 sm:p-9 md:overflow-y-auto">
              <AnimatePresence mode="wait" initial={false}>
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <DrawnTick />
                    <p className="h-display mt-7 text-3xl text-brand-charcoal">{r.sentTitle}</p>
                    <p className="mt-3 max-w-sm text-body-lg text-brand-charcoal/75">{r.sentBody}</p>
                    <button type="button" onClick={onClose} className="btn-dark mt-8">
                      {r.closeLabel}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" exit={{ opacity: 0 }} onSubmit={onSubmit} className="relative">
                    <Honeypot idPrefix="popup-" />
                    <h3 className="h-display pr-12 text-2xl text-brand-charcoal sm:text-[1.75rem]">{r.formTitle}</h3>

                    <GroupLabel>{r.aboutYou}</GroupLabel>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field idPrefix="popup-" label={r.fields.name} name="name" autoComplete="name" />
                      <Field idPrefix="popup-" label={r.fields.phone} name="phone" type="tel" autoComplete="tel" />
                      <div className="sm:col-span-2">
                        <Field idPrefix="popup-" label={r.fields.email} name="email" type="email" autoComplete="email" />
                      </div>
                    </div>

                    <GroupLabel>{r.aboutSchool}</GroupLabel>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <Field idPrefix="popup-" label={r.fields.schoolName} name="schoolName" />
                      </div>
                      <Field idPrefix="popup-" label={r.fields.area} name="area" />
                      <SelectField idPrefix="popup-" label={r.fields.district} name="district" options={districts} />
                      <div className="sm:col-span-2">
                        <TextAreaField idPrefix="popup-" label={r.fields.message} name="message" rows={3} />
                      </div>
                    </div>

                    {status === "error" && (
                      <p role="alert" className="mt-5 rounded-2xl bg-brand-charcoal/5 px-4 py-3 text-sm font-medium text-brand-charcoal">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-primary mt-7 w-full py-4 text-base"
                    >
                      {status === "sending" ? t.forms.sending : r.submit}
                      <ArrowRight />
                    </button>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <p className="text-xs text-brand-charcoal/60">{r.note}</p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="link-underline text-sm font-semibold text-brand-charcoal/70 hover:text-brand-charcoal"
                      >
                        {r.close}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function GroupLabel({ children }: { children: string }) {
  return (
    <p className="mb-4 mt-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-ochre">
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-brand-charcoal/10" />
    </p>
  );
}
