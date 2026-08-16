import { useState, type ComponentType, type FormEvent } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../i18n";
import { ArrowRight, Check, Hand, Users, Heart } from "../components/icons";

const VOLUNTEER_EMAIL = "suhamunthasir92@gmail.com";

type IconProps = { size?: number };

export default function Volunteer() {
  const { t } = useLanguage();
  const v = t.volunteerPage;
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const fullName = String(data.get("fullName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const location = String(data.get("location") ?? "").trim();
    const helpType = String(data.get("helpType") ?? "").trim();
    const availability = String(data.get("availability") ?? "").trim();
    const experience = String(data.get("experience") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Volunteer application - ${fullName || "New applicant"}`;
    const body = [
      `Full Name: ${fullName}`,
      `Email Address: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `City / District: ${location}`,
      `How would you like to help?: ${helpType}`,
      `Availability: ${availability}`,
      `Relevant skills or experience: ${experience}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const mailto = `mailto:${VOLUNTEER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
  }

  return (
    <>
      <PageHeader
        title={v.title}
        subtitle={v.subtitle}
        image="/images/prep/prep-packing-hall-new.jpg"
      />

      <section className="bg-white section">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[2rem] border border-brand-charcoal/10 bg-brand-cream p-7 shadow-card sm:p-9">
              <SectionHeading
                title="Volunteer application"
                intro={v.intro}
                align="left"
              />

              <form onSubmit={handleSubmit} className="mt-10 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={v.fields.fullName} name="fullName" required placeholder="Your full name" />
                  <Field label={v.fields.email} name="email" type="email" required placeholder="you@example.com" />
                  <Field label={v.fields.phone} name="phone" placeholder="+94 ..." />
                  <Field label={v.fields.location} name="location" placeholder="Colombo, Kandy, Galle..." />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <SelectField label={v.fields.helpType} name="helpType" options={v.options.helpType} />
                  <SelectField label={v.fields.availability} name="availability" options={v.options.availability} />
                </div>

                <Field
                  label={v.fields.experience}
                  name="experience"
                  placeholder="Photos, event help, transport, teaching, design, etc."
                />

                <div>
                  <label className="mb-2 block text-sm font-medium text-brand-charcoal" htmlFor="message">
                    {v.fields.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full rounded-2xl border border-brand-charcoal/10 bg-white px-4 py-3 text-sm text-brand-charcoal outline-none transition focus:border-brand-ochre"
                    placeholder="Tell us what kind of volunteering you'd enjoy and anything we should know."
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button type="submit" className="btn-primary">
                    {v.submit}
                    <ArrowRight />
                  </button>
                  <p className="text-xs leading-relaxed text-brand-charcoal/65">
                    {v.note}
                  </p>
                </div>

                {sent && (
                  <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                    <Check size={18} />
                    Opening your email draft now.
                  </div>
                )}
              </form>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] wash-dark p-7 text-white shadow-card sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow">
                  Next steps
                </p>
                <h2 className="mt-4 h-display text-3xl text-brand-cream">
                  What happens after you submit
                </h2>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-white/80">
                  <li className="flex gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-yellow">
                      1
                    </span>
                    We open a ready-to-send email addressed to the team.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-yellow">
                      2
                    </span>
                    Your details appear in the message so nothing gets missed.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-yellow">
                      3
                    </span>
                    Send it from your email app and we'll reply as soon as possible.
                  </li>
                </ul>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                <MiniCard icon={Hand} title="Packing nights" text="Help sort, count and wrap supplies." />
                <MiniCard icon={Users} title="School visits" text="Join delivery days and hands-on support." />
                <MiniCard icon={Heart} title="Fundraising" text="Support drives, events and outreach." />
              </div>

              <div className="rounded-[2rem] border border-brand-charcoal/10 bg-brand-cream-deep p-7 shadow-card sm:p-9">
                <p className="text-sm font-semibold text-brand-charcoal">Prefer a quick way in?</p>
                <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/75">
                  You can also go back to the main partner section and explore
                  other ways to help.
                </p>
                <Link to="/#partner" className="btn-light mt-5 inline-flex">
                  Back to Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-brand-charcoal" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-brand-charcoal/10 bg-white px-4 py-3 text-sm text-brand-charcoal outline-none transition focus:border-brand-ochre"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-brand-charcoal" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        className="w-full rounded-2xl border border-brand-charcoal/10 bg-white px-4 py-3 text-sm text-brand-charcoal outline-none transition focus:border-brand-ochre"
        defaultValue={options[0]}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function MiniCard({
  icon: Icon,
  title,
  text,
}: {
  icon: ComponentType<IconProps>;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-brand-charcoal/10 bg-white p-5 shadow-soft">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-yellow/20 text-brand-ochre">
        <Icon size={22} />
      </span>
      <h3 className="mt-4 font-semibold text-brand-charcoal">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/75">{text}</p>
    </div>
  );
}
