import { AnimatePresence, motion } from "framer-motion";
import { useState, type ComponentType, type FormEvent, type ReactNode } from "react";
import { useLanguage } from "../i18n";
import { EASE } from "./Motion";
import { RevealGroup, RevealItem } from "./Reveal";

/*
 * Shared pieces for the site's forms (Volunteer, Refer a School). Every
 * field is required; submissions post to the CMS server, which saves them
 * and emails the team over SMTP.
 */

type Status = "idle" | "sending" | "sent" | "error";

export function useFormSubmit(type: "volunteer" | "recommend" | "refer") {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(`/api/forms/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(body.error ?? t.forms.error);
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setError(t.forms.error);
      setStatus("error");
    }
  }

  return { status, error, onSubmit };
}

const inputClass =
  "w-full rounded-2xl border border-brand-charcoal/10 bg-white px-4 py-3 text-sm text-brand-charcoal outline-none transition duration-300 placeholder:text-brand-charcoal/45 hover:border-brand-charcoal/25 focus:border-brand-ochre focus:shadow-[0_0_0_4px_rgba(244,180,0,0.18)]";

function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label className="mb-2 block text-sm font-medium text-brand-charcoal" htmlFor={htmlFor}>
      {children}
    </label>
  );
}

export function Field({
  label,
  name,
  type = "text",
  placeholder,
  autoComplete,
  idPrefix = "",
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  /** Keeps ids unique when two forms share a page (e.g. the pop-up). */
  idPrefix?: string;
}) {
  return (
    <div>
      <Label htmlFor={idPrefix + name}>{label}</Label>
      <input
        id={idPrefix + name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputClass}
      />
    </div>
  );
}

export function SelectField({
  label,
  name,
  options,
  idPrefix = "",
}: {
  label: string;
  name: string;
  options: readonly string[];
  idPrefix?: string;
}) {
  const { t } = useLanguage();
  return (
    <div>
      <Label htmlFor={idPrefix + name}>{label}</Label>
      <select id={idPrefix + name} name={name} required defaultValue="" className={inputClass}>
        <option value="" disabled>
          {t.forms.choose}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export function TextAreaField({
  label,
  name,
  placeholder,
  rows = 5,
  idPrefix = "",
}: {
  label: string;
  name: string;
  placeholder?: string;
  rows?: number;
  idPrefix?: string;
}) {
  return (
    <div>
      <Label htmlFor={idPrefix + name}>{label}</Label>
      <textarea
        id={idPrefix + name}
        name={name}
        rows={rows}
        required
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

/** Hidden from people, irresistible to bots. The server drops anything that fills it. */
export function Honeypot({ idPrefix = "" }: { idPrefix?: string } = {}) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={`${idPrefix}website`}>Leave this empty</label>
      <input id={`${idPrefix}website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

/**
 * The form card: shows the form until it is sent, then swaps in a thank-you
 * panel whose tick draws itself.
 */
export function FormCard({
  title,
  intro,
  status,
  error,
  onSubmit,
  submitLabel,
  note,
  sentTitle,
  sentBody,
  icon,
  children,
}: {
  title: string;
  intro: string;
  status: Status;
  error: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  submitLabel: string;
  note: string;
  sentTitle: string;
  sentBody: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-brand-charcoal/10 bg-brand-cream p-7 shadow-card sm:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
            role="status"
          >
            <DrawnTick />
            <h2 className="h-display mt-8 max-w-md text-3xl text-brand-charcoal">{sentTitle}</h2>
            <p className="mt-4 max-w-sm text-body-lg text-brand-charcoal/75">{sentBody}</p>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <h2 className="h-display text-section text-brand-charcoal">{title}</h2>
            <p className="mt-5 max-w-xl text-pretty text-body-lg text-brand-charcoal/80">{intro}</p>

            <form onSubmit={onSubmit} className="relative mt-10 space-y-5">
              <Honeypot />
              {children}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary shrink-0 whitespace-nowrap"
                >
                  {status === "sending" ? t.forms.sending : submitLabel}
                  {icon}
                </button>
                <p className="text-xs leading-relaxed text-brand-charcoal/65">{note}</p>
              </div>
              <AnimatePresence>
                {status === "error" && (
                  <motion.p
                    role="alert"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden rounded-2xl bg-brand-charcoal/5 px-4 py-3 text-sm font-medium text-brand-charcoal"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DrawnTick() {
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true">
      <motion.circle
        cx="44"
        cy="44"
        r="40"
        fill="none"
        stroke="#F4B400"
        strokeWidth="3"
        initial={{ pathLength: 0, rotate: -90 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
        style={{ originX: "50%", originY: "50%" }}
      />
      <motion.path
        d="M27 45 L39 57 L62 33"
        fill="none"
        stroke="#3A3A37"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.6, ease: EASE }}
      />
    </svg>
  );
}

/** The dark "what happens next" panel beside each form. */
export function NextSteps({ title, steps }: { title: string; steps: readonly string[] }) {
  return (
    <div className="rounded-[2rem] wash-dark p-7 text-white shadow-card sm:p-9">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow">Next steps</p>
      <h2 className="h-display mt-4 text-3xl text-brand-cream">{title}</h2>
      <RevealGroup className="relative mt-7 space-y-5" stagger={0.15}>
        {/* The thread between the numbered steps draws downward */}
        <motion.span
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
          className="absolute bottom-3 left-[13px] top-3 w-px origin-top bg-brand-yellow/30"
        />
        {steps.map((step, i) => (
          <RevealItem key={step}>
            <div className="relative flex gap-4 text-sm leading-relaxed text-white/80">
              <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-charcoal-deep text-xs font-semibold text-brand-yellow ring-1 ring-brand-yellow/40">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}

type IconProps = { size?: number };

export function MiniCard({
  icon: Icon,
  title,
  text,
}: {
  icon: ComponentType<IconProps>;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="group rounded-3xl border border-brand-charcoal/10 bg-white p-5 shadow-soft"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-yellow/20 text-brand-ochre transition-colors duration-300 group-hover:bg-brand-yellow group-hover:text-brand-ink">
        <Icon size={22} />
      </span>
      <h3 className="mt-4 font-semibold text-brand-charcoal">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/75">{text}</p>
    </motion.div>
  );
}
