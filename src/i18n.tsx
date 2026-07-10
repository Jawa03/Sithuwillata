import { Fragment, type ReactNode } from "react";

/**
 * Renders a copy string where phrases wrapped in **double asterisks** are shown
 * bold. Keeps the surrounding text and colour intact.
 */
export function renderRich(text: string): ReactNode {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

/*
 * All site copy follows the Sithuwillata Athwelak brand articulation:
 *   Vision   — A future where every child has the opportunity to realise
 *              their potential.
 *   Mission  — Creating opportunities that unlock potential.
 *   Tone     — Optimistic but never unrealistic. Empowering but never
 *              pity-driven. Approachable but never overly emotional.
 *              Trustworthy but never complicated.
 */
export const translations = {
  nav: {
    links: [
      { label: "Home" },
      { label: "Our Impact" },
      { label: "Projects" },
      { label: "About Us" },
      { label: "Gallery" },
    ],
    getInvolved: [
      {
        title: "Donate",
        desc: "Fund learning resources that open doors for children.",
      },
      {
        title: "Volunteer",
        desc: "Share your time and skills on school visits and packing days.",
      },
      {
        title: "Sponsor School Supplies",
        desc: "Give a child a complete, ready-to-learn kit.",
      },
      {
        title: "Partner With Us",
        desc: "Build lasting initiatives as a school, company or community.",
      },
    ],
    cta: "Get Involved",
    megaTagline: "Every contribution creates impact.",
    donateNow: "Donate Now",
    donateToday: "Donate Today",
    getInvolvedHeading: "Get Involved",
  },
  hero: {
    badge: "Sithuwillata Athwelak",
    titlePre: "Potential is everywhere. ",
    titleAccent: "Opportunity should be too.",
    subtitle:
      "We work alongside rural Sri Lankan communities to create **opportunities through education**, helping every child learn, grow and realise what they're capable of.",
    donate: "Donate",
    volunteer: "Get Involved",
    scroll: "Scroll",
  },
  belief: {
    eyebrow: "Our belief",
    statement: "Meaningful change begins with people.",
    support:
      "A child's future should never be defined by where they are born. Together with families, volunteers and supporters, we make sure it isn't.",
  },
  coreProcess: {
    eyebrow: "How we work",
    heading: "Creating opportunities, step by step",
    intro:
      "Our approach is simple and transparent. We listen to schools and communities, gather the right resources, and deliver them in person, so **every contribution becomes a real opportunity** for a child.",
    steps: [
      {
        title: "Listen First",
        text: "We connect with local schools, teachers and families to understand what would help their children most.",
      },
      {
        title: "Gather Together",
        text: "Donors and volunteers contribute books, supplies, funds and time through trusted local campaigns.",
      },
      {
        title: "Deliver in Person",
        text: "We hand every kit to the child it was packed for, and stay connected as they learn and grow.",
      },
    ],
  },
  impactModel: {
    eyebrow: "Our purpose",
    heading: "The future we want to manifest.",
    cards: [
      {
        label: "Vision",
        title: "Our Vision",
        text: "A future where every child has the opportunity to realise their potential.",
        cta: "Our story",
      },
      {
        label: "Mission",
        title: "Our Mission",
        text: "Creating opportunities that unlock potential. Every day we work with schools, families and supporters to **open doors for children through education**.",
        cta: "Join us",
      },
    ],
  },
  featuredStory: {
    eyebrow: "A story of confidence",
    quote:
      "Receiving school supplies gave me confidence to begin the new term with hope.",
    name: "A Student",
    place: "Sri Lanka",
    body: "With the right tools and people who believe in them, children begin the term ready to learn, with a confidence that carries far beyond the classroom.",
    badge: "Ready to learn",
  },
  impactNumbers: {
    eyebrow: "Our impact",
    heading: "Opportunity, measured in real change.",
    stats: [
      "Students Supported",
      "Schools Reached",
      "Volunteers",
      "Projects Completed",
      "Districts Reached",
    ],
  },
  partner: {
    eyebrow: "Get involved",
    heading: "Together, we create change.",
    intro:
      "Meaningful change begins with people. Every contribution of time, skills or support creates opportunity for a child.",
    cards: [
      {
        title: "Donate",
        text: "Fund learning resources and school programmes that open doors for children.",
        cta: "Donate Today",
      },
      {
        title: "Volunteer",
        text: "Share your time, skills and knowledge, and become part of a purpose-driven community.",
        cta: "Join Us",
      },
      {
        title: "Partner",
        text: "Build lasting initiatives with us as a school, company or community group.",
        cta: "Partner With Us",
      },
    ],
  },
  newsletter: {
    heading: "Stay close to the story",
    intro:
      "A short letter with our projects, milestones and the children your support reaches.",
    thanksTitle: "Thank you!",
    thanksBody: "You're part of the story now. We'll keep you posted.",
    firstName: "First Name",
    email: "Email Address",
    subscribe: "Subscribe",
  },
  pages: {
    impact: {
      eyebrow: "Our impact",
      title: "Lasting impact, made together.",
      subtitle:
        "Every number here is a child with new opportunities, and a community growing stronger through education.",
    },
    about: {
      eyebrow: "About us",
      title: "Creating opportunities that unlock potential.",
      subtitle:
        "Sithuwillata Athwelak is a community of volunteers, families and supporters who believe every child has potential, and that opportunity should reach every one of them.",
    },
    projects: {
      eyebrow: "Our work",
      title: "Projects that open doors.",
      subtitle:
        "From sourcing supplies to school visits, this is how your support becomes opportunity.",
      items: [
        {
          tag: "Ongoing",
          title: "School Supply Drive",
          place: "Pettah Market, Colombo",
          text: "Sourcing books, stationery and colour pencils in bulk to assemble ready-to-learn kits for children starting the new term.",
          image: "/images/prep/prep-sorting-supplies.jpg",
        },
        {
          tag: "Ongoing",
          title: "Packing & Wrapping Days",
          place: "Volunteer Hub",
          text: "Volunteers gather to count, wrap and label every parcel by hand, so each child receives a complete, personal kit.",
          image: "/images/prep/prep-wrapping-parcels.jpg",
        },
        {
          tag: "Completed",
          title: "Stationery Sourcing Run",
          place: "Pettah, Colombo",
          text: "A full day in the market choosing the right supplies: crayons, exercise books and pencil cases children are proud to carry.",
          image: "/images/prep/prep-market-counter.jpg",
        },
        {
          tag: "Completed",
          title: "Overnight Packing Marathon",
          place: "Volunteer Hub",
          text: "The team worked late into the night sorting donations into hundreds of boxes, ready for delivery to rural schools.",
          image: "/images/prep/prep-night-packing.jpg",
        },
        {
          tag: "Upcoming",
          title: "Rural School Delivery",
          place: "Outstation Districts",
          text: "Transporting the prepared kits directly to schools and handing them to each child in person.",
          image: "/images/prep/prep-trolley-supplies.jpg",
        },
        {
          tag: "Upcoming",
          title: "Volunteer School Visits",
          place: "Nationwide",
          text: "Regular visits where volunteers mentor students, run activities and deliver donated supplies in person.",
          image: "/images/prep/prep-packing-green.jpg",
        },
      ],
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Moments of opportunity.",
      subtitle:
        "Real glimpses from our preparation days: sourcing supplies in the Pettah market and packing them with care for rural schools.",
      images: [
        { src: "/images/prep/prep-sorting-supplies.jpg", caption: "Sorting school supplies for each child" },
        { src: "/images/prep/prep-night-packing.jpg", caption: "Packing late into the night" },
        { src: "/images/prep/prep-market-counter.jpg", caption: "Sourcing stationery in the Pettah market" },
        { src: "/images/prep/prep-wrapping-parcels.jpg", caption: "Wrapping parcels by hand" },
        { src: "/images/prep/prep-packing-green.jpg", caption: "Every kit checked and counted" },
        { src: "/images/prep/prep-trolley-supplies.jpg", caption: "Books and supplies ready to move" },
        { src: "/images/prep/prep-market-stall.jpg", caption: "Choosing the right supplies" },
        { src: "/images/prep/prep-pettah-street.jpg", caption: "Carrying donations through Colombo" },
        { src: "/images/prep/prep-boy-wrapping.jpg", caption: "A volunteer wraps the finished parcels" },
        { src: "/images/prep/prep-books-box.jpg", caption: "Boxed and labelled for delivery" },
        { src: "/images/prep/prep-shopping.jpg", caption: "Picking out colour pencils and crayons" },
        { src: "/images/prep/prep-pencil-cases.jpg", caption: "Pencil cases children are proud to carry" },
      ],
    },
  },
  footer: {
    ctaPre: "Together, ",
    ctaAccent: "we create change.",
    getInvolved: "Get Involved",
    columns: [
      { title: "Meet Us", links: ["About Us", "Team", "Contact"] },
      {
        title: "Learn More",
        links: ["Impact", "Projects", "Gallery", "Stories"],
      },
      {
        title: "Get Involved",
        links: ["Donate", "Volunteer", "Sponsor Supplies", "Partner With Us"],
      },
    ],
    tagline:
      "Creating opportunities that unlock potential through learning resources, school programmes and community support across rural Sri Lanka.",
    madeWith: "Made with care in Sri Lanka.",
  },
  donateBanner: {
    eyebrow: "Every contribution creates impact",
    title: "Opportunity",
    titleAccent: "creates change.",
    intro:
      "Your support gives a child the tools, encouragement and confidence to shape their own future. Be part of it.",
    donate: "Donate Now",
    volunteer: "Volunteer With Us",
  },
  homeStory: {
    eyebrow: "Who we are",
    title: "It started with a single box of books.",
    body: "Sithuwillata Athwelak began as a handful of friends packing school supplies at a kitchen table. Today we are a growing community of volunteers, donors and teachers working alongside rural schools, creating opportunities that help children discover what they're capable of.",
    points: [
      "Community-led and volunteer-powered",
      "Transparent from donation to delivery",
      "Designed for lasting impact, not one-off giving",
    ],
    cta: "More about us",
    statValue: 500,
    statSuffix: "+",
    statLabel: "children reached and growing",
  },
  homeProjects: {
    eyebrow: "Our work",
    title: "Where support becomes opportunity.",
    intro:
      "Follow a donation's journey from the market to a classroom, every step powered by people who care.",
    cta: "See all projects",
    view: "View project",
  },
  journey: {
    eyebrow: "Our journey",
    title: "Growing, one classroom at a time.",
    intro:
      "From a single box of books to a community of hundreds. Here's how far we've come together.",
    milestones: [
      {
        year: "2021",
        title: "The first kitchen-table drive",
        text: "A small group of friends packed the very first boxes of books and stationery for a village school.",
      },
      {
        year: "2022",
        title: "Volunteers answer the call",
        text: "Word spread. Over a hundred volunteers joined packing days, sorting supplies late into the night.",
      },
      {
        year: "2023",
        title: "Reaching new districts",
        text: "We carried kits beyond Colombo into rural outstation districts, delivering directly to classrooms.",
      },
      {
        year: "Today",
        title: "A growing community",
        text: "500+ children supported, 25+ schools reached, and a community ready to reach many more.",
      },
    ],
  },
  testimonials: {
    eyebrow: "In their words",
    title: "The people who make it possible.",
    intro:
      "Students, volunteers and teachers on what opportunity really means.",
    items: [
      {
        quote:
          "Receiving school supplies gave me the confidence to begin the new term with hope. I felt like someone believed in me.",
        name: "Nimasha",
        role: "Student, Grade 6",
        image: "/images/prep/prep-boy-wrapping.jpg",
      },
      {
        quote:
          "Packing kits with strangers who became friends. That's where I found my sense of purpose.",
        name: "Dilan",
        role: "Volunteer since 2022",
        image: "/images/prep/prep-night-packing.jpg",
      },
      {
        quote:
          "With a complete set of supplies, my students walk into class ready to learn. It changes how they see school.",
        name: "Mrs. Perera",
        role: "Teacher, rural district",
        image: "/images/prep/prep-sorting-supplies.jpg",
      },
    ],
  },
  aboutPage: {
    missionEyebrow: "Our belief",
    missionTitle: "Potential is everywhere. Opportunity should be too.",
    missionBody:
      "Across rural communities, too many children face barriers to quality education, not because they lack ability but because they lack access. We believe a child's future should never be defined by where they are born.",
    pillars: {
      eyebrow: "What we stand on",
      title: "The foundations we grow on.",
      items: [
        {
          title: "Every Child Has Potential",
          text: "Every child has the ability to thrive. Our role is to create opportunities that help children discover their strengths, nurture their confidence and realise what they're capable of, regardless of where they begin.",
        },
        {
          title: "Opportunity Creates Change",
          text: "Learning is more than academic achievement. It opens doors, broadens perspectives and gives every child the confidence to shape their own future.",
        },
        {
          title: "Together We Create Change",
          text: "Compassion grows when people come together with a shared purpose. By connecting children, families, volunteers and supporters, we build a community where kindness becomes instinctive.",
        },
        {
          title: "Lasting Impact",
          text: "Meaningful support should leave people stronger. Every initiative is designed to build confidence, encourage independence and inspire communities to keep creating change together.",
        },
      ],
    },
    values: {
      eyebrow: "Our values",
      title: "The principles we don't compromise on.",
      items: [
        {
          title: "Potential",
          text: "We see possibility before limitation, celebrating growth, encouraging curiosity and focusing on strengths rather than circumstances.",
        },
        {
          title: "Compassion",
          text: "We lead with empathy, kindness and respect, building relationships on trust, listening before we act and always putting people first.",
        },
        {
          title: "Opportunity",
          text: "Access creates possibility. By removing barriers to education, we create meaningful pathways for children to learn, grow and thrive.",
        },
        {
          title: "Community",
          text: "Humanity grows when people choose to care for one another. We help build communities where kindness is part of everyday life.",
        },
      ],
    },
    founder: {
      eyebrow: "What we believe",
      quote:
        "The future isn't shaped by a few extraordinary acts. It's shaped by ordinary people choosing to care.",
      name: "Sithuwillata Athwelak",
      role: "Our community",
    },
  },
  impactPage: {
    districtsEyebrow: "Across the island",
    districtsTitle: "Opportunity, delivered district by district.",
    districtsIntro:
      "Our volunteers travel across the island to deliver support in person, building relationships that last beyond a single visit.",
    districts: [
      { name: "Colombo", detail: "Sourcing & packing hub" },
      { name: "Gampaha", detail: "School supply drives" },
      { name: "Kandy", detail: "Rural classroom visits" },
      { name: "Anuradhapura", detail: "Outstation deliveries" },
    ],
  },
  logo: {
    title: "Sithuwillata Athwelak",
    sub: "Creating opportunities that unlock potential",
  },
} as const;

export type Translation = typeof translations;

export function LanguageProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useLanguage() {
  return { t: translations };
}
