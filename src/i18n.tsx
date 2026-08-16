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
 *   Vision:   A future where every child has the opportunity to realise
 *              their potential.
 *   Mission:  Creating opportunities that unlock potential.
 *   Tone:     Optimistic but never unrealistic. Empowering but never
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
        desc: "Money goes straight to supplies, bought wholesale at Pettah.",
      },
      {
        title: "Volunteer",
        desc: "Join a packing night or come along on a school delivery.",
      },
      {
        title: "Sponsor School Supplies",
        desc: "Cover a complete kit for one child's school year.",
      },
      {
        title: "Partner With Us",
        desc: "Run a supply drive with your school, office or community.",
      },
    ],
    cta: "Get Involved",
    megaTagline: "Every box here is packed by hand.",
    donateNow: "Donate Now",
    donateToday: "Donate Today",
    getInvolvedHeading: "Get Involved",
  },
  hero: {
    badge: "Sithuwillata Athwelak",
    titlePre: "Potential is everywhere. ",
    titleAccent: "Opportunity should be too.",
    subtitle:
      "We buy school supplies wholesale at Pettah market, pack them into kits by hand, and put each one **directly into the hands of a child** in a rural Sri Lankan school.",
    donate: "Donate",
    volunteer: "Get Involved",
    scroll: "Scroll",
  },
  belief: {
    statement: "No child should start the school year with an empty bag.",
    support:
      "Plenty of children in rural Sri Lanka miss the first weeks of term because exercise books and pencils cost more than the family can spare that month. That's a fixable problem, and we fix it one kit at a time.",
  },
  coreProcess: {
    heading: "From Pettah market to the classroom",
    intro:
      "There's no complicated model here. A teacher tells us what their students are missing, we buy it in bulk, volunteers pack it, and **we bring it to the school ourselves**.",
    steps: [
      {
        title: "Ask the Teachers",
        text: "Every drive starts with the people who see the gap daily. Principals and teachers tell us what their students actually need. That list, not our guess, becomes the shopping list.",
      },
      {
        title: "Buy and Pack Together",
        text: "We shop wholesale in the Pettah market so donations stretch further, then volunteers count, wrap and label every kit by hand at packing nights.",
      },
      {
        title: "Deliver It in Person",
        text: "The kits travel with us. Each one is handed to the child it was packed for, and we stay in touch with every school we visit.",
      },
    ],
  },
  impactModel: {
    heading: "What all of this is for.",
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
    quote:
      "Receiving school supplies gave me confidence to begin the new term with hope.",
    name: "A Student",
    place: "Sri Lanka",
    body: "A complete kit of exercise books, pencils and a bag that isn't torn changes how a child walks through the school gate on the first day of term. That moment is what we pack for.",
    badge: "Ready to learn",
  },
  impactNumbers: {
    heading: "What the boxes add up to.",
    stats: [
      "Students Supported",
      "Schools Reached",
      "Volunteers",
      "Projects Completed",
      "Districts Reached",
    ],
  },
  partner: {
    heading: "There's a job here for you.",
    intro:
      "Everything we do runs on donated money and donated weekends. Pick whichever way in suits you.",
    cards: [
      {
        title: "Donate",
        text: "Fund the supplies themselves. Because we buy wholesale at Pettah, every rupee stretches further than it would in a shop.",
        cta: "Donate Today",
      },
      {
        title: "Volunteer",
        text: "Come to one packing night and you'll see why people keep returning. Counting, wrapping, labelling: simple work that matters.",
        cta: "Join Us",
      },
      {
        title: "Partner",
        text: "Schools, companies and community groups run collection drives with us, or sponsor the kits for an entire classroom.",
        cta: "Partner With Us",
      },
    ],
  },
  newsletter: {
    heading: "Hear about the next delivery",
    intro:
      "One short email when something real happens: a packing night scheduled, a school reached, a drive completed. Nothing else.",
    thanksTitle: "Thank you!",
    thanksBody: "We'll write when there's news worth sending.",
    firstName: "First Name",
    email: "Email Address",
    subscribe: "Subscribe",
  },
  pages: {
    impact: {
      title: "Counted kit by kit.",
      subtitle:
        "Nothing here is a projection. These are the students, schools and districts that packed boxes have actually reached since 2021.",
    },
    about: {
      title: "It started around a kitchen table.",
      subtitle:
        "Sithuwillata Athwelak is a volunteer effort of friends, families and donors who buy, pack and deliver school kits to children in rural Sri Lanka.",
    },
    projects: {
      title: "What we're working on.",
      subtitle:
        "Market runs, packing nights and school deliveries, with where each one stands right now.",
      items: [
        {
          tag: "Ongoing",
          title: "School Supply Drive",
          place: "Pettah Market, Colombo",
          text: "Sourcing books, stationery and colour pencils in bulk to assemble ready-to-learn kits for children starting the new term.",
          image: "/images/prep/prep-rural-handover-new.jpg",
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
          image: "/images/prep/prep-pettah-market-new.jpg",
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
      title: "Days like these.",
      subtitle:
        "Straight from our camera rolls: haggling in the Pettah market, packing late at the hub, and stacking the finished kits for the road.",
      images: [
        { src: "/images/prep/prep-rural-handover-new.jpg", caption: "Sorting school supplies for each child" },
        { src: "/images/prep/prep-night-packing.jpg", caption: "Packing late into the night" },
        { src: "/images/prep/prep-pettah-market-new.jpg", caption: "Sourcing stationery in the Pettah market" },
        { src: "/images/prep/prep-wrapping-parcels.jpg", caption: "Wrapping parcels by hand" },
        { src: "/images/prep/prep-packing-green.jpg", caption: "Every kit checked and counted" },
        { src: "/images/prep/prep-trolley-supplies.jpg", caption: "Books and supplies ready to move" },
        { src: "/images/prep/prep-market-stall.jpg", caption: "Choosing the right supplies" },
        { src: "/images/prep/prep-pettah-street.jpg", caption: "Carrying donations through Colombo" },
        { src: "/images/prep/prep-packing-hall-new.jpg", caption: "A volunteer wraps the finished parcels" },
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
      { title: "Meet Us", links: ["About Us", "Team"] },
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
      "A volunteer-run effort putting school supplies into the hands of children across rural Sri Lanka. Bought wholesale, packed by hand, delivered in person.",
    madeWith: "Made with care in Sri Lanka.",
  },
  donateBanner: {
    title: "Help fill",
    titleAccent: "the next box.",
    intro:
      "Fund the supplies, join a packing night, or ride along on a delivery. Every kit that reaches a classroom starts with someone deciding to pitch in.",
    donate: "Donate Now",
    volunteer: "Volunteer With Us",
  },
  volunteerPage: {
    title: "Volunteer With Us",
    subtitle:
      "Share a few details and we’ll draft an email to the team at suhamunthasir92@gmail.com so your application goes straight through.",
    intro:
      "We’re always glad to hear from people who want to pack, deliver, organise, photograph, or simply lend a hand where it matters most.",
    fields: {
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone / WhatsApp",
      location: "City / District",
      helpType: "How would you like to help?",
      availability: "Availability",
      experience: "Relevant skills or experience",
      message: "A short note about why you’d like to volunteer",
    },
    options: {
      helpType: [
        "Packing and wrapping",
        "School deliveries",
        "Fundraising and outreach",
        "Photography / media",
        "General volunteer support",
      ],
      availability: [
        "Weekdays",
        "Weekends",
        "Evenings",
        "Flexible",
      ],
    },
    submit: "Email My Application",
    note: "This opens your email app with the form details filled in and addressed to suhamunthasir92@gmail.com.",
  },
  // No payment gateway. Every gift moves by direct bank transfer, and this
  // is the detail sheet the "Donate" buttons across the site open.
  donateModal: {
    title: "Send it straight to the account.",
    intro:
      "We don't run a card or online payment gateway. Transfer directly using the details below, tap to copy each one.",
    fields: [
      { label: "Account Name", value: "Sithuwillata Athwelak" },
      { label: "Bank", value: "Commercial Bank of Ceylon PLC" },
      { label: "Branch", value: "Colombo 07" },
      { label: "Account Number", value: "8012 3456 7890" },
      { label: "SWIFT / BIC", value: "CCEYLKLX" },
    ],
    reference: "Add your name as the payment reference, so we know who to thank.",
    copy: "Copy",
    copied: "Copied",
    close: "Close",
  },
  homeStory: {
    title: "It started with a single box of books.",
    body: "In 2021, a few friends packed school supplies at a kitchen table for one village school. The friends multiplied, and so did the boxes. The routine hasn't changed. Buy, pack, deliver. It just happens in bigger rooms now, for schools across four districts.",
    points: [
      "Run entirely by volunteers",
      "Wholesale buying, so every donation stretches further",
      "The same schools, term after term, not one-off drops",
    ],
    cta: "More about us",
    statValue: 750,
    statSuffix: "+",
    statLabel: "children reached and growing",
  },
  homeProjects: {
    title: "What's moving right now.",
    intro:
      "Follow the kits from the Pettah market counter to the classroom door.",
    cta: "See all projects",
    view: "View project",
  },
  journey: {
    title: "Growing, one classroom at a time.",
    intro:
      "From a single box of books to hundreds of kits a term. Here's how it happened.",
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
        text: "750+ children supported, 10+ schools reached, and a volunteer crew ready for many more.",
      },
    ],
  },
  testimonials: {
    title: "The people who make it possible.",
    intro:
      "From the people at both ends of a school kit: the ones who pack them and the ones who open them.",
    items: [
      {
        quote:
          "Receiving school supplies gave me the confidence to begin the new term with hope. I felt like someone believed in me.",
        name: "Nimasha",
        role: "Student, Grade 6",
        image: "/images/prep/prep-packing-hall-new.jpg",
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
        image: "/images/prep/prep-rural-handover-new.jpg",
      },
    ],
  },
  aboutPage: {
    missionTitle: "Potential is everywhere. Opportunity should be too.",
    missionBody:
      "Across rural communities, too many children face barriers to quality education, not because they lack ability but because they lack access. We believe a child's future should never be defined by where they are born.",
    pillars: {
      title: "Four things we won't budge on.",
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
      quote:
        "The future isn't shaped by a few extraordinary acts. It's shaped by ordinary people choosing to care.",
      name: "Sithuwillata Athwelak",
      role: "Our community",
    },
  },
  impactPage: {
    districtsTitle: "Where the kits have gone.",
    districtsIntro:
      "Volunteers travel with every delivery, and the relationship with each school doesn't end when the boxes are unloaded.",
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
