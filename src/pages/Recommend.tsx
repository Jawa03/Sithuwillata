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
import { ArrowRight, Book, MapPin, Users } from "../components/icons";

/**
 * Refer a School: people who know a school or village that needs kits
 * tell the team about it. Same structure as the Volunteer page.
 */
export default function Recommend() {
  const { t } = useLanguage();
  const page = t.pages.recommend;
  const r = t.recommendPage;
  const { status, error, onSubmit } = useFormSubmit("recommend");
  const icons = [Book, Users, MapPin];

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrows.pages.recommend}
        title={page.title}
        accent={page.accent}
        subtitle={page.subtitle}
        image="/images/prep/prep-books-box.jpg"
      >
        <a href="#recommend" className="btn-primary px-8 py-4 text-base focus-visible:ring-offset-brand-ink">
          {page.cta}
          <ArrowRight />
        </a>
      </PageHeader>

      <section id="recommend" className="scroll-mt-24 bg-white section">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <Reveal>
              <FormCard
                title={r.formTitle}
                intro={r.intro}
                status={status}
                error={error}
                onSubmit={onSubmit}
                submitLabel={r.submit}
                note={r.note}
                sentTitle={r.sentTitle}
                sentBody={r.sentBody}
                icon={<ArrowRight />}
              >
                <FieldsetTitle>About you</FieldsetTitle>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={r.fields.name} name="name" placeholder={r.placeholders.name} autoComplete="name" />
                  <Field label={r.fields.email} name="email" type="email" placeholder={r.placeholders.email} autoComplete="email" />
                  <Field label={r.fields.phone} name="phone" type="tel" placeholder={r.placeholders.phone} autoComplete="tel" />
                  <SelectField label={r.fields.relationship} name="relationship" options={r.options.relationship} />
                </div>

                <FieldsetTitle>About the area</FieldsetTitle>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={r.fields.schoolName} name="schoolName" placeholder={r.placeholders.schoolName} />
                  <Field label={r.fields.area} name="area" placeholder={r.placeholders.area} />
                  <SelectField label={r.fields.district} name="district" options={r.options.district} />
                  <SelectField label={r.fields.students} name="students" options={r.options.students} />
                </div>
                <Field label={r.fields.needs} name="needs" placeholder={r.placeholders.needs} />
                <TextAreaField label={r.fields.message} name="message" placeholder={r.placeholders.message} />
              </FormCard>
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.1}>
                <NextSteps title={r.nextTitle} steps={r.nextSteps} />
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {r.cards.map((card, i) => (
                  <Reveal key={card.title} delay={0.15 + i * 0.05}>
                    <MiniCard icon={icons[i]} title={card.title} text={card.text} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <DonateBanner image="/images/prep/hero-kits-laid-out.jpg" />
    </>
  );
}

function FieldsetTitle({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3 pt-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-ochre">
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-brand-charcoal/10" />
    </p>
  );
}
