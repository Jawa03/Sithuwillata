import Hero from "../components/Hero";
import TrustBand from "../components/TrustBand";
import HomeStory from "../components/HomeStory";
import FeaturedActivities from "../components/FeaturedActivities";
import Testimonials from "../components/Testimonials";
import PartnerWithUs from "../components/PartnerWithUs";
import Newsletter from "../components/Newsletter";

// Deliberately calm: intro → belief & trust → story → work → voices → act.
// Deeper detail (journey, how we work, vision & mission) lives on inner pages.
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBand />
      <HomeStory />
      <FeaturedActivities />
      <Testimonials />
      <PartnerWithUs />
      <Newsletter />
    </>
  );
}
