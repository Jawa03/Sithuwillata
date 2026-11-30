import { Link } from "react-router-dom";
import PageHeader, { type HeroSlide } from "./PageHeader";
import { useLanguage, renderRich } from "../i18n";
import { useContent } from "../content";
import { useDonateModal } from "./DonateModal";

// The charity's own photos: seminar photos from the team's Drive, and kit
// photos exported from the originals in images/PREPARATION.
const HERO_SLIDES: readonly HeroSlide[] = [
  // Students at work during Seminar Series 01, H/Kirama Dhammananda Maha
  // Vidyalaya. The clients asked for the children to come first.
  { src: "/images/projects/seminar-01/students-at-work.jpg", position: "center 55%" },
  // Wrapping finished kits in yellow at the volunteer hub.
  { src: "/images/prep/hero-wrapping-yellow.jpg", position: "center 58%" },
  // Kits laid out across the hall floor, mid-pack. Framed high to keep faces in.
  { src: "/images/prep/hero-kits-laid-out.jpg", position: "center 36%" },
  // Loading the cart on Maliban Street, Pettah. Framed low, on the people
  // and the cart rather than the shop signs.
  { src: "/images/prep/hero-pettah-cart.jpg", position: "center 88%" },
];

/** Home hero: the shared page opening with the slideshow and both asks. */
export default function Hero() {
  const { t } = useLanguage();
  const { hero } = useContent();
  const openDonateModal = useDonateModal();

  return (
    <PageHeader
      id="top"
      title={hero.titlePre}
      accent={hero.titleAccent}
      subtitle={renderRich(hero.subtitle)}
      slides={HERO_SLIDES}
    >
      <button
        onClick={openDonateModal}
        className="btn-primary px-8 py-4 text-base focus-visible:ring-offset-brand-ink"
      >
        {t.hero.donate}
      </button>
      <Link
        to="/#partner"
        className="btn-ghost-light px-8 py-4 text-base focus-visible:ring-offset-brand-ink"
      >
        {t.hero.volunteer}
      </Link>
    </PageHeader>
  );
}
