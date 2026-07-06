import PageHeader from "../components/PageHeader";
import { AboutMission, Values, Founder } from "../components/AboutSections";
import ImpactModel from "../components/ImpactModel";
import CoreProcess from "../components/CoreProcess";
import Journey from "../components/Journey";
import DonateBanner from "../components/DonateBanner";
import { useLanguage } from "../i18n";

export default function About() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader
        eyebrow={t.pages.about.eyebrow}
        title={t.pages.about.title}
        subtitle={t.pages.about.subtitle}
        image="/images/prep/prep-boy-wrapping.jpg"
      />
      <AboutMission />
      <ImpactModel />
      <CoreProcess />
      <Values />
      <Founder />
      <Journey />
      <DonateBanner image="/images/prep/prep-shopping.jpg" />
    </>
  );
}
