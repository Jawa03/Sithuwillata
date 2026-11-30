import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

/* ------------------------------------------------------------------ */
/* Types shared by the public site and the admin dashboard.            */
/* ------------------------------------------------------------------ */

export type HeroContent = {
  badge: string;
  titlePre: string;
  titleAccent: string;
  subtitle: string;
};

export type StoryContent = {
  quote: string;
  name: string;
  place: string;
  body: string;
  badge: string;
  image: string;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
  image: string;
};

/** Recurring work behind every kit (market runs, packing, deliveries). No status: it's ongoing by nature. */
export type Activity = {
  title: string;
  place: string;
  text: string;
  image: string;
};

/**
 * A larger, one-off piece of work: a numbered project or a seminar series.
 * Drafts (`published: false`) stay hidden on the site until filled in.
 */
export type Initiative = {
  slug: string;
  kind: "Project" | "Seminar Series" | string;
  /** "01", "02"... shown with the kind, e.g. "Project 01". */
  number: string;
  title: string;
  /** Free-text date label, e.g. "October 2024". */
  date: string;
  place: string;
  summary: string;
  /** Paragraphs separated by blank lines; **bold** works. */
  body: string;
  cover: string;
  photos: string[];
  published: boolean;
};

/** The pop-up shown on arrival, inviting school referrals for the next project. */
export type Announcement = {
  enabled: boolean;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
};

export type GalleryImage = {
  src: string;
  caption: string;
};

/** One diary (blog) entry. `body` is plain paragraphs separated by blank lines; **bold** works. */
export type DiaryEntry = {
  slug: string;
  title: string;
  /** Free-text date label, e.g. "2023" or "March 2024". */
  date: string;
  author: string;
  excerpt: string;
  cover: string;
  body: string;
};

export type SiteContent = {
  hero: HeroContent;
  story: StoryContent;
  stats: Stat[];
  activities: Activity[];
  initiatives: Initiative[];
  gallery: GalleryImage[];
  diary: DiaryEntry[];
  announcement: Announcement;
};

/* ------------------------------------------------------------------ */
/* Defaults, used until the CMS content loads (and during prerender). */
/* ------------------------------------------------------------------ */

// Starter entries, written only from facts already on the site (the journey
// milestones and project notes). Replace or extend them from /admin.
const DEFAULT_DIARY: DiaryEntry[] = [
  {
    slug: "beyond-colombo",
    title: "Taking the kits beyond Colombo.",
    date: "2023",
    author: "The volunteer team",
    excerpt:
      "The year the boxes left the city and travelled to classrooms in rural outstation districts.",
    cover: "/images/prep/prep-trolley-supplies.jpg",
    body: "In 2023 we carried kits beyond Colombo for the first time, into rural outstation districts, and delivered them **directly to classrooms**.\n\nColombo stayed the sourcing and packing hub. From there, the kits reached classrooms in Kandy, Hambantota, Matugama and Nikaweratiya.\n\nVolunteers travel with every delivery, and the relationship with each school does not end when the boxes are unloaded. The same schools hear from us term after term.",
  },
  {
    slug: "when-the-volunteers-multiplied",
    title: "When the volunteers multiplied.",
    date: "2022",
    author: "The volunteer team",
    excerpt:
      "Word spread, and more than a hundred people joined the packing days.",
    cover: "/images/prep/prep-night-packing-cropped.jpg",
    body: "Word spread in 2022. Over a hundred volunteers joined packing days, sorting supplies late into the night.\n\nOn the longest of those nights the team worked through, sorting donations into hundreds of boxes ready for delivery to rural schools.\n\nThe work itself is simple: counting, wrapping, labelling. Every parcel is done by hand, so each child receives a complete, personal kit.",
  },
  {
    slug: "it-started-at-a-kitchen-table",
    title: "It started at a kitchen table.",
    date: "2021",
    author: "The volunteer team",
    excerpt:
      "A few friends, one village school, and the first boxes of books and stationery.",
    cover: "/images/prep/prep-books-box.jpg",
    body: "In 2021, a few friends packed school supplies at a kitchen table for one village school. Those were the very first boxes of books and stationery.\n\nThe routine set that year has not changed. **Buy, pack, deliver.** It happens in bigger rooms now, for schools from Nikaweratiya to Hambantota, but every kit still starts the same way.",
  },
];

const SEMINAR_01 = "/images/projects/seminar-01";

// Seminar Series 01 comes from the team's shared Drive folder (photos dated
// 30/10/2024; sub-folders named for the speakers). Projects 01 to 05 are
// listed now and show "on the way" until photos or a write-up are added.
const DEFAULT_INITIATIVES: Initiative[] = [
  {
    slug: "seminar-series-01",
    kind: "Seminar Series",
    number: "01",
    title: "Seminars at H/Kirama Dhammananda Maha Vidyalaya.",
    date: "October 2024",
    place: "Kirama, Hambantota District",
    summary:
      "The first seminar series took the team into the main hall of a national school in Hambantota District.",
    body: "Seminar Series 01 was held at **H/Kirama Dhammananda Maha Vidyalaya**, a national school in Hambantota District. Sessions were led by Eranga and Suranga.\n\nStudents worked through handouts in the main hall while the speakers taught from the whiteboard and moved between the rows, answering questions one to one.",
    cover: `${SEMINAR_01}/students-at-work.jpg`,
    photos: [
      `${SEMINAR_01}/school-sign.jpg`,
      `${SEMINAR_01}/hall-wide.jpg`,
      `${SEMINAR_01}/whiteboard-session.jpg`,
      `${SEMINAR_01}/handouts.jpg`,
      `${SEMINAR_01}/one-to-one-help.jpg`,
      `${SEMINAR_01}/students-listening.jpg`,
      `${SEMINAR_01}/reading-together.jpg`,
      `${SEMINAR_01}/front-of-hall.jpg`,
      `${SEMINAR_01}/students-with-speaker.jpg`,
      `${SEMINAR_01}/full-hall.jpg`,
      `${SEMINAR_01}/volunteer-team.jpg`,
    ],
    published: true,
  },
  ...["01", "02", "03", "04", "05"].map(
    (number): Initiative => ({
      slug: `project-${number}`,
      kind: "Project",
      number,
      title: "",
      date: "",
      place: "",
      summary: "",
      body: "",
      cover: "",
      photos: [],
      published: true,
    })
  ),
];

export const DEFAULT_CONTENT: SiteContent = {
  hero: {
    badge: "Sithuwillata Athwelak",
    titlePre: "Potential is everywhere. ",
    titleAccent: "Opportunity should be too.",
    subtitle:
      "We buy school supplies wholesale at Pettah market, pack them into kits by hand, and put each one **directly into the hands of a child** in a rural Sri Lankan school.",
  },
  story: {
    quote:
      "Receiving school supplies gave me confidence to begin the new term with hope.",
    name: "A Student",
    place: "Sri Lanka",
    body: "A complete kit of exercise books, pencils and a bag that isn't torn changes how a child walks through the school gate on the first day of term. That moment is what we pack for.",
    badge: "Ready to learn",
    image: "/images/prep/prep-sorting-supplies.jpg",
  },
  stats: [
    { value: 750, suffix: "+", label: "Students Supported", image: "/images/prep/prep-packing-green.jpg" },
    { value: 10, suffix: "+", label: "Schools Reached", image: "/images/prep/prep-market-stall.jpg" },
    { value: 100, suffix: "+", label: "Volunteers", image: "/images/prep/prep-boy-wrapping.jpg" },
    { value: 10, suffix: "+", label: "Projects Completed", image: "/images/prep/prep-books-box.jpg" },
    { value: 4, suffix: "+", label: "Districts Reached", image: "/images/prep/prep-pettah-street-cropped.jpg" },
  ],
  activities: [
    {
      title: "School Supply Drive",
      place: "Pettah Market, Colombo",
      text: "Sourcing books, stationery and colour pencils in bulk to assemble ready-to-learn kits for children starting the new term.",
      image: "/images/prep/prep-sorting-supplies.jpg",
    },
    {
      title: "Packing & Wrapping Days",
      place: "Volunteer Hub",
      text: "Volunteers gather to count, wrap and label every parcel by hand, so each child receives a complete, personal kit.",
      image: "/images/prep/prep-wrapping-parcels.jpg",
    },
    {
      title: "Stationery Sourcing Run",
      place: "Pettah, Colombo",
      text: "A full day in the market choosing the right supplies: crayons, exercise books and pencil cases children are proud to carry.",
      image: "/images/prep/prep-market-counter.jpg",
    },
    {
      title: "Overnight Packing Marathon",
      place: "Volunteer Hub",
      text: "The team worked late into the night sorting donations into hundreds of boxes, ready for delivery to rural schools.",
      image: "/images/prep/prep-night-packing-cropped.jpg",
    },
    {
      title: "Rural School Delivery",
      place: "Outstation Districts",
      text: "Transporting the prepared kits directly to schools and handing them to each child in person.",
      image: "/images/prep/prep-trolley-supplies.jpg",
    },
    {
      title: "Volunteer School Visits",
      place: "Nationwide",
      text: "Regular visits where volunteers mentor students, run activities and deliver donated supplies in person.",
      image: "/images/prep/prep-packing-green.jpg",
    },
  ],
  gallery: [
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
  diary: DEFAULT_DIARY,
  initiatives: DEFAULT_INITIATIVES,
  announcement: {
    enabled: true,
    eyebrow: "Coming this December",
    title: "A new project starts in December.",
    body: "Know a school that should be part of it? Refer it here and your note goes straight to the volunteer team.",
    image: `${SEMINAR_01}/students-at-work.jpg`,
  },
};

/** Fills any missing sections from the defaults so a partial content.json never breaks the site. */
export function mergeContent(
  remote: (Partial<SiteContent> & { projects?: Activity[] }) | null | undefined
): SiteContent {
  if (!remote) return DEFAULT_CONTENT;
  // Older saves kept activities under "projects"; read them until re-saved.
  const activities = remote.activities?.length ? remote.activities : remote.projects;
  return {
    hero: { ...DEFAULT_CONTENT.hero, ...remote.hero },
    story: { ...DEFAULT_CONTENT.story, ...remote.story },
    stats: remote.stats?.length ? remote.stats : DEFAULT_CONTENT.stats,
    activities: activities?.length ? activities : DEFAULT_CONTENT.activities,
    initiatives: Array.isArray(remote.initiatives) ? remote.initiatives : DEFAULT_CONTENT.initiatives,
    gallery: remote.gallery?.length ? remote.gallery : DEFAULT_CONTENT.gallery,
    // An empty diary is a valid choice, so only fall back when the key is missing.
    diary: Array.isArray(remote.diary) ? remote.diary : DEFAULT_CONTENT.diary,
    announcement: { ...DEFAULT_CONTENT.announcement, ...remote.announcement },
  };
}

/** URL-safe slug from a title, used when a diary entry has no slug set. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function initiativeSlug(item: Initiative): string {
  return slugify(item.slug) || slugify(`${item.kind} ${item.number}`);
}

/** Whether there is anything to show beyond the number (photos or words). */
export function initiativeHasContent(item: Initiative): boolean {
  return Boolean(item.cover || item.photos.length || item.summary.trim() || item.body.trim());
}

/** "Seminar Series 01", "Project 03". */
export function initiativeLabel(item: Initiative): string {
  return [item.kind, item.number].filter(Boolean).join(" ");
}

export function entrySlug(entry: DiaryEntry): string {
  return slugify(entry.slug) || slugify(entry.title);
}

/* ------------------------------------------------------------------ */
/* Provider: fetches the live content from the CMS on mount.           */
/* ------------------------------------------------------------------ */

const ContentContext = createContext<SiteContent>(DEFAULT_CONTENT);
// True once the CMS fetch has settled (success or failure), so pages that
// look items up by URL can wait instead of flashing "not found".
const ContentLoadedContext = createContext(false);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/content")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setContent(mergeContent(data));
      })
      .catch(() => {
        /* API not running (e.g. static preview), defaults stay in place. */
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ContentContext.Provider value={content}>
      <ContentLoadedContext.Provider value={loaded}>{children}</ContentLoadedContext.Provider>
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}

export function useContentLoaded() {
  return useContext(ContentLoadedContext);
}
