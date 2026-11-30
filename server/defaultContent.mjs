// Seed content written to server/data/content.json on first run.
// Mirrors DEFAULT_CONTENT in src/content.tsx so the admin dashboard starts
// with the same copy the site ships with. Sections left out here (the diary)
// fall back to the client defaults through mergeContent until first saved.

export const DEFAULT_CONTENT = {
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
      image: "/images/prep/prep-night-packing-cropped.jpg",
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
};
