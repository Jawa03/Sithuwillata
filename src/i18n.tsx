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
    // Home is reached through the logo, so it has no label here.
    links: [
      { label: "Our Impact" },
      { label: "Activities" },
      { label: "Projects" },
      { label: "Diary" },
      { label: "About Us" },
      { label: "Refer a School" },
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
    captions: [
      "Delivery day at a rural school",
      "Packing night at the volunteer hub",
      "A supply run through Pettah",
    ],
  },
  belief: {
    statement: "No child should start the school year with an empty bag.",
    support:
      "Plenty of children in rural Sri Lanka miss the first weeks of term because exercise books and pencils cost more than the family can spare that month. That's a fixable problem, and we fix it one kit at a time.",
  },
  coreProcess: {
    heading: "From Pettah market to the classroom.",
    route: ["Pettah market", "Volunteer hub", "The classroom"],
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
      "Everything we do runs on donated money and donated weekends. Pick whichever way suits you.",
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
      title: "Counted",
      accent: "kit by kit.",
      subtitle:
        "Nothing here is a projection. These are the students, schools and districts that packed boxes have actually reached since 2021.",
    },
    about: {
      title: "It started around",
      accent: "a kitchen table.",
      subtitle:
        "Sithuwillata Athwelak is a volunteer effort of friends, families and donors who buy, pack and deliver school kits to children in rural Sri Lanka.",
    },
    activities: {
      title: "How every kit",
      accent: "comes together.",
      subtitle:
        "Market runs, packing nights and school deliveries: the work that repeats every term, by hand.",
      galleryCta: "See the gallery",
      sectionTitle: "The work behind every kit.",
      sectionIntro:
        "None of this has a start and end date. It's the routine that turns donations into ready-to-learn kits.",
    },
    projects: {
      title: "Projects that",
      accent: "go further.",
      subtitle:
        "Alongside the school kits, we take on bigger pieces of work inside the schools themselves, from numbered projects to seminar series.",
      listTitle: "Every project, documented.",
      listIntro: "Each one with the school, the date and the photos from the day.",
      seminarsTitle: "Seminar series.",
      seminarsIntro: "Sessions inside the schools, with the students in the hall.",
      pending: "Photos on the way",
      countProjects: "Projects",
      countSeminars: "Seminar series",
      collageCaption: "From Seminar Series 01 and our packing nights.",
      next: {
        eyebrow: "Next project",
        title: "A new project starts in December.",
        body: "Know a school that should be part of it? Refer it and your note goes straight to the volunteer team.",
        cta: "Refer a school",
      },
      view: "View project",
      photos: "From the day",
      back: "All projects",
      more: "More projects",
      notFound: "We couldn't find that project.",
    },
    diary: {
      title: "Notes from",
      accent: "the road.",
      subtitle:
        "Short entries from the people doing the work: market runs, packing nights and the journey to each school.",
      latest: "Latest entry",
      more: "Earlier entries",
      read: "Read the entry",
      back: "All diary entries",
      next: "Keep reading",
      empty: "The first entries are on their way.",
      notFound: "We couldn't find that entry.",
    },
    recommend: {
      title: "Know a school",
      accent: "that needs us?",
      subtitle:
        "Every drive starts with someone who sees the gap up close. Tell us about a school or village where children start term without the basics.",
      cta: "Refer a school",
    },
    gallery: {
      title: "Days like these.",
      subtitle:
        "Straight from our camera rolls: haggling in the Pettah market, packing late at the hub, and stacking the finished kits for the road.",
      images: [
        { src: "/images/prep/prep-sorting-supplies.jpg", caption: "Sorting school supplies for each child" },
        { src: "/images/prep/prep-night-packing-cropped.jpg", caption: "Packing late into the night" },
        { src: "/images/prep/prep-market-counter.jpg", caption: "Sourcing stationery in the Pettah market" },
        { src: "/images/prep/prep-wrapping-parcels.jpg", caption: "Wrapping parcels by hand" },
        { src: "/images/prep/prep-packing-green.jpg", caption: "Every kit checked and counted" },
        { src: "/images/prep/prep-trolley-supplies.jpg", caption: "Books and supplies ready to move" },
        { src: "/images/prep/prep-market-stall.jpg", caption: "Choosing the right supplies" },
        { src: "/images/prep/prep-pettah-street-cropped.jpg", caption: "Carrying donations through Colombo" },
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
      { title: "Meet Us", links: ["About Us", "Diary"] },
      {
        title: "Learn More",
        links: ["Impact", "Activities", "Projects", "Gallery"],
      },
      {
        title: "Get Involved",
        links: ["Donate", "Volunteer", "Refer a School", "Partner With Us"],
      },
    ],
    tagline:
      "A volunteer-run effort putting school supplies into the hands of children across rural Sri Lanka. Bought wholesale, packed by hand, delivered in person.",
    // Credit line in the footer's last row; names link to LinkedIn.
    credit: "Website by",
    creditAnd: "and",
    follow: "Follow along",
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
    title: "Come and",
    accent: "lend a hand.",
    cta: "Apply to volunteer",
    subtitle:
      "Packing nights, delivery days and market runs all start with a short note. Tell us how you'd like to help and we'll take it from there.",
    intro:
      "We're always glad to hear from people who want to pack, deliver, organise, photograph, or simply lend a hand where it matters most.",
    fields: {
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone / WhatsApp",
      location: "City / District",
      helpType: "How would you like to help?",
      availability: "Availability",
      experience: "Relevant skills or experience",
      message: "A short note about why you'd like to volunteer",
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
    submit: "Send My Application",
    note: "Every field is needed. Your application goes straight to the volunteer team's inbox.",
    sentTitle: "Thank you. Your application is with the team.",
    sentBody: "We'll reply to the email address you gave.",
    nextTitle: "What happens after you apply",
    nextSteps: [
      "Your application goes straight to the volunteer team's inbox.",
      "We reply to the email address you gave.",
      "You join the packing night, delivery or drive that suits you.",
    ],
  },
  recommendPage: {
    formTitle: "Refer a school",
    intro:
      "Principals, teachers, parents and neighbours see what's missing long before we do. The more you can tell us, the better we can plan.",
    fields: {
      name: "Your Name",
      email: "Email Address",
      phone: "Phone / WhatsApp",
      relationship: "Your connection to the area",
      schoolName: "School name",
      area: "Village or town",
      district: "District",
      students: "Approximate number of students",
      needs: "What the students need most",
      message: "Why should this area be next?",
    },
    placeholders: {
      name: "Your full name",
      email: "you@example.com",
      phone: "+94 ...",
      schoolName: "e.g. the school's full name",
      area: "Village, town or division",
      needs: "Exercise books, pencils, school bags...",
      message: "Tell us about the school and the children who'd receive the kits.",
    },
    options: {
      relationship: [
        "Teacher or principal",
        "Parent or guardian",
        "Local resident",
        "Volunteer or community worker",
        "Other",
      ],
      students: ["Under 50", "50 to 100", "100 to 250", "250 to 500", "More than 500"],
      district: [
        "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo",
        "Galle", "Gampaha", "Hambantota", "Jaffna", "Kalutara",
        "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar",
        "Matale", "Matara", "Monaragala", "Mullaitivu", "Nuwara Eliya",
        "Polonnaruwa", "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya",
      ],
    },
    submit: "Send Recommendation",
    note: "Every field is needed. Your recommendation goes straight to the volunteer team's inbox.",
    sentTitle: "Thank you. It's with the team.",
    sentBody: "We read every recommendation, and we'll reply to the email address you gave if we need more detail.",
    nextTitle: "What happens next",
    nextSteps: [
      "Your recommendation lands in the volunteer team's inbox.",
      "We speak to the school to learn what the students actually need.",
      "When a drive fits, that list becomes our next shopping list.",
    ],
    cards: [
      { title: "Rural schools", text: "Classrooms where supplies run short at the start of every term." },
      { title: "Whole villages", text: "Communities where families can't spare the cost of books that month." },
      { title: "Any district", text: "We reach from Nikaweratiya to Hambantota today, and want the list to grow." },
    ],
  },
  referPopup: {
    close: "Not now",
    closeLabel: "Close",
    formTitle: "Refer a school",
    aboutYou: "About you",
    aboutSchool: "About the school",
    trust: "Goes straight to the volunteer team's inbox.",
    submit: "Refer this school",
    note: "Every field is needed.",
    sentTitle: "Thank you. It's with the team.",
    sentBody: "We'll reply to the email address you gave if we need more detail.",
    fields: {
      name: "Your name",
      email: "Email address",
      phone: "Phone / WhatsApp",
      schoolName: "School name",
      area: "Village or town",
      district: "District",
      message: "Why should this school be part of it?",
    },
  },
  forms: {
    choose: "Choose one",
    sending: "Sending…",
    error: "Something went wrong. Please try again in a moment.",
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
    body: "In 2021, a few friends packed school supplies at a kitchen table for one village school. The friends multiplied, and so did the boxes. The routine hasn't changed. Buy, pack, deliver. It just happens in bigger rooms now, for schools from Nikaweratiya to Hambantota.",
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
    title: "The work behind every kit.",
    intro:
      "Follow the kits from the Pettah market counter to the classroom door.",
    cta: "See all activities",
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
        image: "/images/prep/prep-boy-wrapping.jpg",
      },
      {
        quote:
          "Packing kits with strangers who became friends. That's where I found my sense of purpose.",
        name: "Dilan",
        role: "Volunteer since 2022",
        image: "/images/prep/prep-night-packing-cropped.jpg",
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
      title: "How we show up.",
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
      { name: "Kandy", detail: "Rural classroom visits" },
      { name: "Hambantota", detail: "Hambantota District" },
      { name: "Matugama", detail: "Kalutara District" },
      { name: "Nikaweratiya", detail: "Kurunegala District" },
    ],
  },
  // Short section labels shown above headings.
  eyebrows: {
    heroTag: "Volunteer-run · Sri Lanka · Since 2021",
    belief: "Why we exist",
    story: "Our story",
    projects: "Projects",
    activities: "Activities",
    voices: "Voices",
    getInvolved: "Get involved",
    newsletter: "Newsletter",
    impactNumbers: "By the numbers",
    process: "How it works",
    districts: "Where we work",
    journey: "Our journey",
    featuredStory: "One story",
    mission: "What we believe",
    visionMission: "Vision & mission",
    pillars: "Our pillars",
    values: "Our values",
    pages: {
      impact: "Our impact",
      about: "About us",
      projects: "Projects",
      activities: "Activities",
      gallery: "Gallery",
      volunteer: "Volunteer",
      diary: "Diary",
      recommend: "Refer a school",
    },
    since: "Since",
    scroll: "Scroll",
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
