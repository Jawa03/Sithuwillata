import PageHeader from "../components/PageHeader";
import ImpactNumbers from "../components/ImpactNumbers";
import CoreProcess from "../components/CoreProcess";
import Districts from "../components/Districts";
import Journey from "../components/Journey";
import FeaturedStory from "../components/FeaturedStory";
import DonateBanner from "../components/DonateBanner";
import { useLanguage } from "../i18n";

// The proof page: numbers → how we work → where → the journey → one story.
export default function Impact() {
  const { t } = useLanguage();
  return (
    <>
      <PageHeader
        eyebrow={t.eyebrows.pages.impact}
        title={t.pages.impact.title}
        accent={t.pages.impact.accent}
        subtitle={t.pages.impact.subtitle}
        image="/images/prep/prep-packing-green.jpg"
      />
      <ImpactNumbers />
      <CoreProcess />
      <Districts />
      <Journey />
      <FeaturedStory />
      <DonateBanner image="/images/prep/hero-pettah-cart.jpg" />
    </>
  );
}
