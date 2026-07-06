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
      { title: "Donate", desc: "Fund books, supplies and learning support." },
      { title: "Volunteer", desc: "Join school visits and packing days." },
      {
        title: "Sponsor School Supplies",
        desc: "Give a child a ready-to-learn kit.",
      },
      {
        title: "Partner With Us",
        desc: "Schools, companies and community groups.",
      },
    ],
    cta: "Get Involved",
    megaTagline: "Your small step, a child's future",
    donateNow: "Donate Now",
    donateToday: "Donate Today",
    getInvolvedHeading: "Get Involved",
  },
  hero: {
    badge: "For rural Sri Lankan children",
    titlePre: "Empowering Rural Children Through ",
    titleAccent: "Education.",
    subtitle:
      "We improve rural children's access to quality **education, learning resources, and personal development opportunities**.",
    donate: "Donate",
    volunteer: "Volunteer",
    scroll: "Scroll",
  },
  supportedBy: {
    heading: "Supported by kind hearts across Sri Lanka",
    supporters: [
      "Local Donors",
      "Volunteers",
      "Schools",
      "Communities",
      "Teachers",
      "Families",
    ],
  },
  coreProcess: {
    eyebrow: "Our objective",
    heading: "Reducing educational inequality in rural communities",
    intro:
      "Through school donation projects, educational seminars, awareness programmes, and community support, we aim to **reduce educational inequality** and help every child build the confidence, knowledge, and skills for a brighter future.",
    steps: [
      {
        title: "Identify Children & Schools in Need",
        text: "We connect with local schools and communities to understand what children need most.",
      },
      {
        title: "Collect Donations & Resources",
        text: "We gather books, school supplies, funds, and volunteer support through trusted local campaigns.",
      },
      {
        title: "Deliver Support With Care",
        text: "We visit schools and communities directly to distribute support and create meaningful impact.",
      },
    ],
  },
  impactModel: {
    eyebrow: "What we stand for",
    heading: "Our vision and mission.",
    cards: [
      {
        label: "Vision",
        title: "Our Vision",
        text: "A future where every rural child is educated, empowered, and equipped to transform their life and community.",
        cta: "Get Involved",
      },
      {
        label: "Mission",
        title: "Our Mission",
        text: "To bridge the educational gap in rural communities by supporting children with learning resources, school donation projects, educational seminars, awareness programmes, and community-based initiatives that **strengthen their knowledge, confidence, and opportunities for success.**",
        cta: "Support Us",
      },
    ],
  },
  featuredStory: {
    eyebrow: "A story of hope",
    quote:
      "Receiving school supplies gave me confidence to begin the new term with hope.",
    name: "A Student",
    place: "Sri Lanka",
    body: "Through the support of kind donors and volunteers, children receive the tools they need to continue learning with dignity.",
    badge: "A hand for learning",
  },
  impactNumbers: {
    eyebrow: "Our impact so far",
    heading: "Kindness, measured in real change.",
    stats: [
      "Students Supported",
      "Schools Reached",
      "Volunteers",
      "Projects Completed",
      "Districts Reached",
    ],
  },
  partner: {
    eyebrow: "Be part of it",
    heading: "Lend a hand. Change a future.",
    intro:
      "Every contribution, big or small, helps a Sri Lankan child learn with dignity.",
    cards: [
      {
        title: "Donate",
        text: "Help provide school supplies and learning support for children.",
        cta: "Donate Today",
      },
      {
        title: "Volunteer",
        text: "Join school visits, packing days, and community support activities.",
        cta: "Join Us",
      },
      {
        title: "Partner",
        text: "Work with us as a school, company, or community group.",
        cta: "Partner With Us",
      },
    ],
  },
  newsletter: {
    heading: "Follow Our Journey",
    intro: "Get updates about our projects, donation drives, and school visits.",
    thanksTitle: "Thank you!",
    thanksBody: "Thank you for joining our journey.",
    firstName: "First Name",
    email: "Email Address",
    subscribe: "Subscribe",
  },
  pages: {
    impact: {
      eyebrow: "Our impact",
      title: "The change we measure together.",
      subtitle:
        "Every book delivered and every school reached is a step toward a more equal future for rural Sri Lankan children.",
    },
    about: {
      eyebrow: "About us",
      title: "Who we are and why we do this.",
      subtitle:
        "Sithuwillata Athwalak is a community movement working to reduce educational inequality in rural Sri Lanka.",
    },
    projects: {
      eyebrow: "Our work",
      title: "Projects bringing learning to life.",
      subtitle:
        "From school supply drives to learning seminars, here is where your support goes.",
      items: [
        {
          tag: "Ongoing",
          title: "School Supply Drive",
          place: "Pettah Market, Colombo",
          text: "Sourcing books, stationery, and colour pencils in bulk to assemble ready-to-learn kits for children starting the new term.",
          image: "/images/prep/prep-sorting-supplies.jpg",
        },
        {
          tag: "Ongoing",
          title: "Packing & Wrapping Days",
          place: "Volunteer Hub",
          text: "Volunteers gather to count, wrap, and label every parcel by hand so each child receives a complete, personal kit.",
          image: "/images/prep/prep-wrapping-parcels.jpg",
        },
        {
          tag: "Completed",
          title: "Stationery Sourcing Run",
          place: "Pettah, Colombo",
          text: "A full day in the market choosing the right supplies — crayons, exercise books, and pencil cases the children love.",
          image: "/images/prep/prep-market-counter.jpg",
        },
        {
          tag: "Completed",
          title: "Overnight Packing Marathon",
          place: "Volunteer Hub",
          text: "The team worked late into the night sorting donations into hundreds of boxes ready for delivery to rural schools.",
          image: "/images/prep/prep-night-packing.jpg",
        },
        {
          tag: "Upcoming",
          title: "Rural School Delivery",
          place: "Outstation Districts",
          text: "Transporting the prepared kits and supplies directly to schools and handing them to children with care.",
          image: "/images/prep/prep-trolley-supplies.jpg",
        },
        {
          tag: "Upcoming",
          title: "Volunteer School Visits",
          place: "Nationwide",
          text: "Regular visits where volunteers mentor students, run activities, and deliver donated supplies in person.",
          image: "/images/prep/prep-packing-green.jpg",
        },
      ],
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Moments from the field.",
      subtitle:
        "Real glimpses from our preparation days — sourcing supplies in the Pettah market and packing them with care for rural schools.",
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
        { src: "/images/prep/prep-pencil-cases.jpg", caption: "Pencil cases the children love" },
      ],
    },
  },
  footer: {
    ctaPre: "We can't do it ",
    ctaAccent: "without you.",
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
      "Empowering rural children through education, with learning resources, school donation projects, seminars, and community support.",
    madeWith: "Made with kindness in Sri Lanka.",
  },
  donateBanner: {
    eyebrow: "Your kindness, their future",
    title: "A small gift today becomes",
    titleAccent: "a lifetime of learning.",
    intro:
      "Every rupee you give buys books, pencils, and hope for a child who simply wants the chance to learn. Stand with them today.",
    donate: "Donate Now",
    volunteer: "Volunteer With Us",
  },
  homeStory: {
    eyebrow: "Our story",
    title: "It started with a single box of books.",
    body: "Sithuwillata Athwalak began as a handful of friends packing school supplies at a kitchen table. Today it is a growing movement of volunteers, donors, and teachers reaching children in the villages that need it most — carrying learning, dignity, and belief directly to their classrooms.",
    points: [
      "Community-led, volunteer-powered, fully transparent",
      "Every kit hand-packed and delivered in person",
      "Working across four districts and growing",
    ],
    cta: "Read our journey",
    statValue: 500,
    statSuffix: "+",
    statLabel: "children reached and counting",
  },
  homeProjects: {
    eyebrow: "On the ground",
    title: "Where your support goes.",
    intro:
      "From the Pettah market at dawn to rural schoolyards, follow the journey of a single donation.",
    cta: "See all projects",
    view: "View project",
  },
  journey: {
    eyebrow: "Our journey",
    title: "Milestones on the road to equal education.",
    intro:
      "A young movement, growing one classroom at a time. Here is how far your kindness has carried us.",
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
        title: "A growing movement",
        text: "500+ children supported, 25+ schools reached — and a community determined to reach thousands more.",
      },
    ],
  },
  testimonials: {
    eyebrow: "In their words",
    title: "The people at the heart of it.",
    intro:
      "Students, volunteers, and teachers on what a little support really means.",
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
          "Packing kits through the night with strangers who became family — that is where I found my purpose.",
        name: "Dilan",
        role: "Volunteer since 2022",
        image: "/images/prep/prep-night-packing.jpg",
      },
      {
        quote:
          "For many of my students, this is the first complete set of supplies they have ever owned. It changes how they see school.",
        name: "Mrs. Perera",
        role: "Teacher, rural district",
        image: "/images/prep/prep-sorting-supplies.jpg",
      },
    ],
  },
  aboutPage: {
    missionEyebrow: "Why we exist",
    missionTitle: "Every child deserves the tools to learn.",
    missionBody:
      "In rural Sri Lanka, talented children fall behind for want of something as simple as a book or a pencil. We exist to close that gap — carrying resources, encouragement, and opportunity to the classrooms the world too often overlooks.",
    values: {
      eyebrow: "What we stand for",
      title: "The values that guide every kit we pack.",
      items: [
        {
          title: "Dignity first",
          text: "We give in a way that honours every child — complete kits, delivered in person, with warmth.",
        },
        {
          title: "Radical transparency",
          text: "Donors see exactly where their kindness goes, from the market stall to the classroom.",
        },
        {
          title: "Community-led",
          text: "Local teachers and families tell us what is needed. We simply help make it happen.",
        },
        {
          title: "Built to last",
          text: "Beyond supplies, we invest in mentoring and confidence that outlasts a single term.",
        },
      ],
    },
    founder: {
      eyebrow: "A note from our founder",
      quote:
        "We don't hand out charity. We hand a child the belief that their future is worth investing in — and then we help them build it.",
      name: "The Founding Team",
      role: "Sithuwillata Athwalak",
    },
  },
  impactPage: {
    districtsEyebrow: "Across the island",
    districtsTitle: "Reaching the villages that need it most.",
    districtsIntro:
      "Our volunteers travel beyond the cities to deliver support directly, district by district.",
    districts: [
      { name: "Colombo", detail: "Sourcing & packing hub" },
      { name: "Gampaha", detail: "School supply drives" },
      { name: "Kandy", detail: "Rural classroom visits" },
      { name: "Anuradhapura", detail: "Outstation deliveries" },
    ],
    beforeAfter: {
      eyebrow: "Real change",
      title: "From empty desks to ready-to-learn.",
      intro:
        "The same classrooms, transformed by a community that refused to look away.",
    },
  },
  logo: {
    title: "Sithuwillata Athwalak",
    sub: "Empowering rural children through education",
  },
} as const;

export type Translation = typeof translations;

export function LanguageProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useLanguage() {
  return { t: translations };
}
