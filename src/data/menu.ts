/**
 * Nova Seafood Restaurant — menu & prices.
 * This is the only file to edit when the menu or prices change. Rebuild after editing.
 *
 * RULES
 * - An item appears on the LIVE site only when `verified: true` AND it has a `price`
 *   (number, LKR) or an owner-approved `priceLabel` (e.g. "Market price — please ask").
 * - Unverified items are DRAFTS: visible only in `npm run dev`, or in a build made with
 *   PUBLIC_SHOW_DRAFTS=true, and always labelled "Draft".
 * - Categories with no visible items are hidden automatically.
 *
 * The drafts below come from recurring themes in public reviews. They are NOT a confirmed
 * menu and have no prices. Replace them with the restaurant's real menu.
 */

export type Dietary = "vegetarian" | "vegan" | "spicy" | "contains-nuts" | "gluten-free";

export interface MenuItem {
  name: string;
  description?: string;
  /** Price in LKR, e.g. 3500 → "LKR 3,500" */
  price?: number;
  /** Used instead of a number, e.g. "Market price — please ask" */
  priceLabel?: string;
  /** e.g. "per 100 g" — only once confirmed */
  unit?: string;
  dietary?: Dietary[];
  verified: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  intro?: string;
  items: MenuItem[];
}

/** TODO: confirm with management, e.g. "Prices in LKR and include taxes. 10% service charge applies." */
export const priceNote: string | null = null;
/** TODO: confirm fresh-catch policy, e.g. "Fresh catch is priced by weight on the day." */
export const marketNote: string | null = null;

export const menu: MenuCategory[] = [
  {
    id: "fresh-catch",
    title: "Fresh Catch",
    items: [
      { name: "Catch of the day", description: "Ask our team what came in today and how you'd like it cooked.", verified: false },
    ],
  },
  {
    id: "prawns",
    title: "Prawns",
    items: [
      { name: "King prawns", description: "Preparation and portion to be confirmed.", verified: false },
      { name: "Tiger prawns", description: "Preparation and portion to be confirmed.", verified: false },
    ],
  },
  {
    id: "crab-lobster",
    title: "Crab & Lobster",
    items: [{ name: "Lobster", description: "Preparation and pricing to be confirmed.", verified: false }],
  },
  {
    id: "platters",
    title: "Seafood Platters",
    items: [{ name: "Seafood platter", description: "Contents and serving size to be confirmed.", verified: false }],
  },
  {
    id: "grilled",
    title: "Grilled Seafood",
    items: [{ name: "Grilled red snapper", description: "Preparation to be confirmed.", verified: false }],
  },
  {
    id: "curries",
    title: "Sri Lankan Curries",
    items: [
      { name: "Sri Lankan fish curry", description: "Coconut-based curry — recipe details to be confirmed.", verified: false },
      { name: "Prawn curry", description: "Recipe details to be confirmed.", verified: false },
    ],
  },
  {
    id: "sides",
    title: "Rice, Roti & Sides",
    items: [{ name: "Coconut roti", verified: false }],
  },
];

export const DIETARY_LABEL: Record<Dietary, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  spicy: "Spicy",
  "contains-nuts": "Contains nuts",
  "gluten-free": "Gluten-free",
};

export function formatPrice(item: MenuItem): string | null {
  if (typeof item.price === "number" && Number.isFinite(item.price)) {
    return `LKR ${item.price.toLocaleString("en-US")}`;
  }
  return item.priceLabel ?? null;
}

export const isLive = (item: MenuItem): boolean => item.verified && formatPrice(item) !== null;

export const showDrafts: boolean =
  import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === "true";

/** Categories and items that should render in the current build. */
export function visibleMenu(): MenuCategory[] {
  return menu
    .map((c) => ({ ...c, items: c.items.filter((i) => showDrafts || isLive(i)) }))
    .filter((c) => c.items.length > 0);
}

export const hasDrafts: boolean = menu.some((c) => c.items.some((i) => !isLive(i)));
