import PageHeader from "../components/PageHeader";
import { AboutMission, Pillars, Values, Founder } from "../components/AboutSections";
import ImpactModel from "../components/ImpactModel";
import DonateBanner from "../components/DonateBanner";
import { useLanguage } from "../i18n";

// One clear arc: belief → vision & mission → pillars → values → closing quote.
export default function About() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader
        eyebrow={t.eyebrows.pages.about}
        title={t.pages.about.title}
        accent={t.pages.about.accent}
        subtitle={t.pages.about.subtitle}
        image="/images/prep/prep-sorting-supplies.jpg"
      />
      <AboutMission />
      <ImpactModel />
      <Pillars />
      <Values />
      <Founder />
      <DonateBanner image="/images/prep/prep-shopping.jpg" />
    </>
  );
}
