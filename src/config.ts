const env = import.meta.env;
export const demo = env.VITE_DEMO_MODE !== "false";
export const siteUrl = (env.VITE_SITE_URL || "").replace(/\/+$/, "");
const query = encodeURIComponent(
  "Sri Vigneswara Catering, 28/3/54 Mupadu Road, Nellore 524002",
);
export const business = {
  name: "Sri Vigneswara Catering",
  phone: "+91 96188 91814",
  phoneLink: "+919618891814",
  whatsapp: "919618891814",
  address:
    "28/3/54, Mupadu Rd, Kisan Nagar, Zakir Hussain Nagar, Kisan Nagar, Nellore, Andhra Pradesh 524002, India",
  maps: `https://www.google.com/maps/search/?api=1&query=${query}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${query}`,
  reviews:
    env.VITE_GOOGLE_REVIEWS_URL ||
    `https://www.google.com/maps/search/?api=1&query=${query}`,
  embed:
    env.VITE_GOOGLE_MAPS_EMBED_URL ||
    `https://maps.google.com/maps?q=${query}&z=17&output=embed`,
  count: env.VITE_GOOGLE_REVIEW_COUNT || "167",
  rating: env.VITE_GOOGLE_RATING || "",
  title: "Sri Vigneswara Catering Nellore | Wedding & Event Caterers",
  description:
    "Explore Sri Vigneswara Catering in Nellore, Andhra Pradesh. Browse traditional Telugu and multi-cuisine menus, catering photos and event enquiry options.",
};

export const photo = (slug: string) =>
  `/images/sri-vigneswara-catering-nellore-${slug}.webp`;
export const menus = [
  {
    slug: "traditional-telugu",
    name: "Traditional Telugu Menu",
    pages: 16,
    desc: "Andhra favourites, regional rice varieties, curries, chutneys, sweets and refreshments.",
  },
  {
    slug: "grand-catering",
    name: "Grand Catering Menu",
    pages: 36,
    desc: "South and North Indian selections, starters, breads, gravies, sweets and desserts.",
  },
  {
    slug: "multi-cuisine",
    name: "Multi-Cuisine & Special Counters",
    pages: 29,
    desc: "Chaat, Chinese and Italian selections, biryanis, sweets and special counters.",
  },
];
export const galleries = [
  ["grand-event-food-stations", "Buffet", "Grand event food stations"],
  ["ornate-catering-counter", "Counters", "Ornate catering counter"],
  ["watermelon-fruit-carving", "Food", "Watermelon fruit carving"],
  ["live-catering-chefs", "Counters", "Live catering chefs"],
  ["wedding-food-counter", "Events", "Wedding food counter"],
  ["decorative-fruit-platter", "Food", "Decorative fruit platter"],
  ["event-buffet-service", "Buffet", "Event buffet service"],
  ["colorful-beverage-bottles", "Drinks", "Colourful refreshments"],
  ["fruit-display-platter", "Food", "Fruit display platter"],
  ["decorated-catering-stall", "Counters", "Decorated catering stall"],
  ["mouth-freshener-display", "Food", "Mouth freshener display"],
  ["colorful-sweets-display", "Food", "Colourful sweets display"],
  ["live-food-counter", "Counters", "Live food counter"],
  ["buffet-chafing-dishes", "Buffet", "Buffet chafing dishes"],
  ["outdoor-catering-setup", "Events", "Outdoor catering setup"],
  ["wedding-catering-guests", "Events", "Wedding catering guests"],
  ["outdoor-event-food-stall", "Counters", "Outdoor event food stall"],
  ["fruit-carving-display", "Food", "Fruit carving display"],
  ["grilled-food-skewers", "Food", "Grilled food skewers"],
  ["live-food-preparation", "Counters", "Live food preparation"],
  ["decorative-event-buffet", "Buffet", "Decorative event buffet"],
  ["purple-refreshment-drink", "Drinks", "Purple refreshment drink"],
  ["fresh-fruit-platters", "Food", "Fresh fruit platters"],
  ["premium-outdoor-food-counter", "Counters", "Premium outdoor food counter"],
  ["illuminated-buffet-stations", "Buffet", "Illuminated buffet stations"],
  ["night-event-catering-team", "Events", "Night event catering team"],
];
// Paraphrases of the three supplied five-star Google review screenshots. No live rating feed.
export const reviews = [
  {
    name: "akhil anumalasetty",
    initials: "AA",
    meta: "5 reviews",
    text: "Praised the catering for his son’s first birthday, especially the flexible menu and helpful recommendations on selecting dishes.",
  },
  {
    name: "Swamy Akurathi",
    initials: "SA",
    meta: "Local Guide · 4 reviews",
    text: "Described the food as delicious, fresh and beautifully presented, with guests appreciating the quality and menu variety.",
  },
  {
    name: "manoj prabhakar",
    initials: "MP",
    meta: "Local Guide · 15 reviews",
    text: "Appreciated the delicious food, quality and timely service, along with the friendly, professional and well-organized staff.",
  },
];
