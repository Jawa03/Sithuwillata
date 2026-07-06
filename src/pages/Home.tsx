import Hero from "../components/Hero";
import TrustBand from "../components/TrustBand";
import HomeStory from "../components/HomeStory";
import FeaturedProjects from "../components/FeaturedProjects";
import Journey from "../components/Journey";
import Testimonials from "../components/Testimonials";
import PartnerWithUs from "../components/PartnerWithUs";
import DonateBanner from "../components/DonateBanner";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBand />
      <HomeStory />
      <FeaturedProjects />
      <Journey />
      <Testimonials />
      <PartnerWithUs />
      <DonateBanner />
      <Newsletter />
    </>
  );
}
