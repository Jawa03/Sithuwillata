// Seed content written to server/data/content.json on first run.
// Mirrors DEFAULT_CONTENT in src/content.tsx so the admin dashboard starts
// with the same copy the site ships with.

export const DEFAULT_CONTENT = {
  hero: {
    badge: "Sithuwillata Athwelak",
    titlePre: "Potential is everywhere. ",
    titleAccent: "Opportunity should be too.",
    subtitle:
      "We work alongside rural Sri Lankan communities to create **opportunities through education**, helping every child learn, grow and realise what they're capable of.",
  },
  story: {
    quote:
      "Receiving school supplies gave me confidence to begin the new term with hope.",
    name: "A Student",
    place: "Sri Lanka",
    body: "With the right tools and people who believe in them, children begin the term ready to learn, with a confidence that carries far beyond the classroom.",
    badge: "Ready to learn",
    image: "/images/prep/prep-sorting-supplies.jpg",
  },
  stats: [
    { value: 500, suffix: "+", label: "Students Supported", image: "/images/prep/prep-packing-green.jpg" },
    { value: 25, suffix: "+", label: "Schools Reached", image: "/images/prep/prep-market-stall.jpg" },
    { value: 100, suffix: "+", label: "Volunteers", image: "/images/prep/prep-boy-wrapping.jpg" },
    { value: 15, suffix: "+", label: "Projects Completed", image: "/images/prep/prep-books-box.jpg" },
    { value: 4, suffix: "+", label: "Districts Reached", image: "/images/prep/prep-pettah-street.jpg" },
  ],
  projects: [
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
  gallery: [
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
};
