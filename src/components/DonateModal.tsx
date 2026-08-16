import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../i18n";
import { Bank, Copy, Check, Close } from "./icons";

/**
 * There is no payment gateway behind this site: every gift moves by direct
 * bank transfer. This context lets any "Donate" control, anywhere in the
 * tree, open the same detail sheet without prop-drilling.
 *
 * NOTE: the account details in `t.donateModal.fields` (src/i18n.tsx) are
 * placeholders. Swap them for the organisation's real bank details before
 * the site goes live.
 */
const DonateModalContext = createContext<() => void>(() => {});

export function useDonateModal() {
  return useContext(DonateModalContext);
}

export function DonateModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <DonateModalContext.Provider value={() => setOpen(true)}>
      {children}
      <DonateModal open={open} onClose={() => setOpen(false)} />
    </DonateModalContext.Provider>
  );
}

function DonateModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const d = t.donateModal;
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Copied state resets on its own, so a second tap always animates again.
  useEffect(() => {
    if (copiedIndex === null) return;
    const timer = window.setTimeout(() => setCopiedIndex(null), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedIndex]);

  useEffect(() => {
    if (!open) setCopiedIndex(null);
  }, [open]);

  const copyField = async (value: string, index: number) => {
    // navigator.clipboard needs both a secure context and a focused document,
    // and this site may well be served over plain http on a LAN address. Fall
    // back to the legacy execCommand path so copying still works there.
    try {
      await navigator.clipboard.writeText(value);
      setCopiedIndex(index);
      return;
    } catch {
      /* fall through to the legacy path below */
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (ok) setCopiedIndex(index);
    } catch {
      // Nothing left to try. The value stays visible and selectable on screen,
      // so the reader can still copy it by hand.
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-brand-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={d.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-[2rem] bg-white shadow-lift sm:rounded-[2rem]"
          >
            <button
              onClick={onClose}
              aria-label={d.close}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-cream text-brand-charcoal transition-colors hover:bg-brand-cream-deep"
            >
              <Close size={20} />
            </button>

            <div className="p-7 sm:p-9">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow/20 text-brand-ochre"
              >
                <Bank size={24} />
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mt-5 font-display text-2xl font-semibold text-brand-charcoal"
              >
                {d.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.14 }}
                className="mt-2.5 text-pretty text-sm leading-relaxed text-brand-charcoal/80"
              >
                {d.intro}
              </motion.p>

              <div className="mt-6 divide-y divide-brand-charcoal/8 overflow-hidden rounded-2xl border border-brand-charcoal/10 bg-brand-cream">
                {d.fields.map((field, i) => (
                  <motion.div
                    key={field.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.18 + i * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-center justify-between gap-3 px-5 py-4"
                  >
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-charcoal/65">
                        {field.label}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-base font-semibold text-brand-charcoal">
                        {field.value}
                      </span>
                    </span>
                    <button
                      onClick={() => copyField(field.value, i)}
                      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-charcoal/80 shadow-soft transition-colors hover:text-brand-charcoal"
                      aria-label={`${d.copy} ${field.label}`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copiedIndex === i ? (
                          <motion.span
                            key="check"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                            className="text-emerald-600"
                          >
                            <Check size={16} />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Copy size={16} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </motion.div>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.55 }}
                className="mt-5 text-pretty text-xs leading-relaxed text-brand-charcoal/70"
              >
                {d.reference}
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
