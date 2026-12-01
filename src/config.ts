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
// `startsAt` feeds search-engine event data. `endsAt` (ISO, Central time) hides the section automatically once the
// event is over, both at build time and in the visitor's browser.
// Details copied from the Cocoa Tickets listing on 2026-12-01.
export const FEATURED_EVENT: {
  title: string;
  eyebrow: string;
  date: string;
  time: string;
  description: string;
  highlights: string[];
  priceNote: string;
  ticketUrl: string;
  ctaLabel: string;
  startsAt: string;
  endsAt: string;
} | null = {
  title: "Wrap & Sip",
  eyebrow: "Holiday Event",
  date: "December 14 & 15",
  time: "5 – 7 pm",
  description:
    "Make your holiday to-do list a little merrier. Bring your unwrapped gifts, gather with friends, and enjoy a cozy evening of gift wrapping, festive sips, and holiday cheer.",
  highlights: [
    "15% off wine by the glass",
    "10% off wine by the bottle",
    "Wrapping station with paper, ribbon & more",
  ],
  priceNote: "$10 wrap ticket · Free if you bring your own supplies",
  ticketUrl: "https://events.cocoatickets.com/marche-bleu/wrap-sip-at-marche-bleu",
  ctaLabel: "Reserve Your Spot",
  startsAt: "2026-12-14T17:00:00-06:00",
  endsAt: "2026-12-15T19:00:00-06:00",
};
