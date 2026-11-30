import PageHeader from "../components/PageHeader";
import DonateBanner from "../components/DonateBanner";
import Reveal from "../components/Reveal";
import {
  Field,
  FormCard,
  MiniCard,
  NextSteps,
  SelectField,
  TextAreaField,
  useFormSubmit,
} from "../components/Forms";
import { useLanguage } from "../i18n";
import { ArrowRight, Hand, Users, Heart } from "../components/icons";

export default function Volunteer() {
  const { t } = useLanguage();
  const v = t.volunteerPage;
  const { status, error, onSubmit } = useFormSubmit("volunteer");

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrows.pages.volunteer}
        title={v.title}
        accent={v.accent}
        subtitle={v.subtitle}
        image="/images/prep/prep-night-packing-cropped.jpg"
      >
        <a href="#apply" className="btn-primary px-8 py-4 text-base focus-visible:ring-offset-brand-ink">
          {v.cta}
          <ArrowRight />
        </a>
      </PageHeader>

      <section id="apply" className="scroll-mt-24 bg-white section">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <Reveal>
              <FormCard
                title="Volunteer application"
                intro={v.intro}
                status={status}
                error={error}
                onSubmit={onSubmit}
                submitLabel={v.submit}
                note={v.note}
                sentTitle={v.sentTitle}
                sentBody={v.sentBody}
                icon={<ArrowRight />}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={v.fields.fullName} name="fullName" placeholder="Your full name" autoComplete="name" />
                  <Field label={v.fields.email} name="email" type="email" placeholder="you@example.com" autoComplete="email" />
                  <Field label={v.fields.phone} name="phone" type="tel" placeholder="+94 ..." autoComplete="tel" />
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
                <TextAreaField
                  label={v.fields.message}
                  name="message"
                  placeholder="Tell us what kind of volunteering you'd enjoy and anything we should know."
                />
              </FormCard>
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.1}>
                <NextSteps title={v.nextTitle} steps={v.nextSteps} />
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                <Reveal delay={0.15}>
                  <MiniCard icon={Hand} title="Packing nights" text="Help sort, count and wrap supplies." />
                </Reveal>
                <Reveal delay={0.2}>
                  <MiniCard icon={Users} title="School visits" text="Join delivery days and hands-on support." />
                </Reveal>
                <Reveal delay={0.25}>
                  <MiniCard icon={Heart} title="Fundraising" text="Support drives, events and outreach." />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DonateBanner
        image="/images/prep/hero-wrapping-yellow.jpg"
        secondary={{ label: t.pages.recommend.cta, to: "/recommend" }}
      />
    </>
  );
}
