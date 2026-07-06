import PageHeader from "../components/PageHeader";
import ImpactNumbers from "../components/ImpactNumbers";
import Districts from "../components/Districts";
import Journey from "../components/Journey";
import FeaturedStory from "../components/FeaturedStory";
import DonateBanner from "../components/DonateBanner";
import { useLanguage } from "../i18n";

export default function Impact() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader
        eyebrow={t.pages.impact.eyebrow}
        title={t.pages.impact.title}
        subtitle={t.pages.impact.subtitle}
        image="/images/prep/prep-market-counter.jpg"
      />
      <ImpactNumbers />
      <Districts />
      <Journey />
      <FeaturedStory />
      <DonateBanner image="/images/prep/prep-trolley-supplies.jpg" />
    </>
  );
}
