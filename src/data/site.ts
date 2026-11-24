/**
 * Nova Seafood Restaurant — business details.
 * Edit this file to change contact details, hours or links across the whole site.
 * Items marked TODO await confirmation from management (see HANDOVER.md).
 */

export interface HoursRow {
  days: string;
  open?: string; // "10:00" (24h)
  close?: string; // "22:00" (24h)
  closed?: boolean;
}

export const site = {
  name: "Nova Seafood Restaurant",
  shortName: "Nova",

  address: {
    street: "Beach Road",
    locality: "Bentota",
    postalCode: "80500",
    country: "Sri Lanka",
    countryCode: "LK",
  },
  landmarkName: "Taj Bentota Resort & Spa",
  landmark: "Opposite Taj Bentota Resort & Spa",

  phoneDisplay: "+94 77 707 2507",
  phoneE164: "+94777072507",

  // TODO: confirm this number is WhatsApp-enabled.
  whatsapp: "94777072507",
  whatsappMessage: "Hello Nova Seafood Restaurant, I would like to make an enquiry.",

  // TODO: listed by Tripadvisor — confirm with management.
  email: "novabentota@gmail.com",

  cuisine: ["Seafood", "Sri Lankan", "Asian", "International"],

  /**
   * TODO: OPENING HOURS — third-party listings disagree (10:00–22:00 daily vs 14:30–22:00).
   * Leave empty until management confirms. While empty, the site asks guests to call/WhatsApp.
   * Example: [{ days: "Monday – Sunday", open: "10:00", close: "22:00" }]
   */
  hours: [] as HoursRow[],
  hoursNote: null as string | null, // e.g. "Closed on Poya days"

  /** TODO: replace with the official Google Business Profile share link. */
  googleProfileUrl:
    "https://www.google.com/maps/search/?api=1&query=Nova%20Seafood%20Restaurant%20Beach%20Road%20Bentota",
  /** TODO: add &destination_place_id=<PLACE_ID> once the pin is verified. */
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Nova%20Seafood%20Restaurant%2C%20Beach%20Road%2C%20Bentota",
  /** TODO: replace with the embed URL from the verified Google Business Profile. */
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Nova%20Seafood%20Restaurant%2C%20Beach%20Road%2C%20Bentota&z=16&output=embed",
  tripadvisorUrl:
    "https://www.tripadvisor.com/Restaurant_Review-g297895-d19087811-Reviews-Nova_Seafood_Restaurant-Bentota_Galle_District_Southern_Province.html",

  /** TODO: official social profiles (also used as schema.org sameAs). */
  social: [] as { label: string; url: string }[],

  /** TODO: verified pin coordinates for structured data. */
  geo: null as { lat: number; lng: number } | null,
} as const;

export function whatsappUrl(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function formatTime(hhmm: string): string {
  const [hRaw, m = "00"] = hhmm.split(":");
  const h = Number(hRaw);
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m === "00" ? "" : `:${m}`} ${suffix}`;
}
