/**
 * Single source of truth for business info.
 * Sourced from the existing (password-gated) Shopify site and the live
 * DoorDash listing on 2026-08-24. Items marked CONFIRM should get a quick
 * owner sign-off before DNS cutover.
 */

// The site's single order link — DoorDash only, per scope.
export const DOORDASH_URL =
  "https://www.doordash.com/store/marche-bleu-fort-worth-38476430/";

export const SITE = {
  name: "Le Marché Bleu",
  shortName: "Marché Bleu",
  domain: "https://marchebleutx.com",
  tagline: "Café · Market · Wine Bar · Fort Worth, TX",
  description:
    "Le Marché Bleu is Fort Worth's French-inspired café, market, and wine bar at 5256 Marathon Ave. Coffee and lunch to order ahead, a curated market to browse, and a wine bar with daily happy hour.",
};

export const CONTACT = {
  addressLine1: "5256 Marathon Ave",
  addressLine2: "Fort Worth, TX 76109",
  phone: "(817) 782-9353",
  phoneHref: "tel:+18177829353",
  email: "marchebleutx@gmail.com",
};

// Updated by owner 2026-10-30: Sun–Thu close 8:00 pm, Fri–Sat close 9:00 pm.
export const HOURS: { days: string; time: string }[] = [
  { days: "Monday – Thursday", time: "7:00 am – 8:00 pm" },
  { days: "Friday – Saturday", time: "8:00 am – 9:00 pm" },
  { days: "Sunday", time: "8:00 am – 8:00 pm" },
];

export const HAPPY_HOUR = {
  when: "Monday – Friday, 3 – 6 pm",
  deal: "$9 wine · $5 draft beer",
};

export const SOCIAL = {
  instagram: "https://www.instagram.com/marchebleu",
  linkedin: "https://www.linkedin.com/company/marche-bleu-tx/",
  yelp: "https://www.yelp.com/biz/march%C3%A9-bleu-fort-worth",
};

export const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Marche+Bleu+5256+Marathon+Ave+Fort+Worth+TX+76109&output=embed";

// Clickable address target — opens the business on Google Maps for directions.
export const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=Marche+Bleu+5256+Marathon+Ave+Fort+Worth+TX+76109";

// Optional announcement bar shown at the very top of every page. Set to ""
// to hide it. (Old site example: "Try our Spooky Seasonals!")
export const ANNOUNCEMENT = "";

// Catering submissions are handled by Netlify Forms; the recipient email is
// configured in the Netlify dashboard (Forms → Notifications), not in code.
// Recipient (per owner): marchebleutx@gmail.com — set this up on first deploy.

// Featured event, highlighted on the home page just below the hero.
// Tickets are sold on Cocoa Tickets (we have no payment processor on-site),
// so the CTA links out. Set FEATURED_EVENT to null to hide the section.
// `date` / `time` are optional: leave them "" and the card still reads fine.
// `endsAt` (ISO, Central time) hides the section automatically once the
// event is over, both at build time and in the visitor's browser.
export const FEATURED_EVENT: {
  title: string;
  eyebrow: string;
  date: string; // e.g. "Thursday, December 11"
  time: string; // e.g. "6 – 8 pm"
  description: string;
  ticketUrl: string;
  ctaLabel: string;
  endsAt: string;
} | null = {
  title: "Wrap & Sip",
  eyebrow: "Upcoming Event",
  date: "", // CONFIRM with owner
  time: "", // CONFIRM with owner
  description:
    "An evening of wine and holiday gift wrapping at Marché Bleu. Pour a glass and get your gifts ready for the season.", // CONFIRM copy
  ticketUrl: "https://events.cocoatickets.com/marche-bleu/wrap-sip-at-marche-bleu",
  ctaLabel: "Get Tickets",
  endsAt: "2026-12-31T23:59:00-06:00", // CONFIRM: set to the event's end time
};
