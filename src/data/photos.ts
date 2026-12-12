/**
 * Photo registry — the restaurant's own photography (supplied Dec 2026).
 * To swap a photo, replace the file in src/assets/photos and update its alt text.
 */
import type { ImageMetadata } from "astro";
import heroSnapper from "@/assets/photos/hero-snapper.jpg";
import exteriorNight from "@/assets/photos/exterior-night.jpg";
import signDusk from "@/assets/photos/sign-dusk.jpg";
import gardenNight from "@/assets/photos/garden-night.jpg";
import catchPhoto from "@/assets/photos/catch.jpg";
import catchTable from "@/assets/photos/catch-table.jpg";
import snapper from "@/assets/photos/snapper.jpg";
import prawnSkewers from "@/assets/photos/prawn-skewers.jpg";
import grilledPrawns from "@/assets/photos/grilled-prawns.jpg";
import prawnCurry from "@/assets/photos/prawn-curry.jpg";
import crabPlatter from "@/assets/photos/crab-platter.jpg";
import lobster from "@/assets/photos/lobster.jpg";
import roti from "@/assets/photos/roti.jpg";

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

export const photos = {
  hero: { src: heroSnapper, alt: "Grilled red snapper with rice and sauce, served at Nova" },
  exterior: { src: exteriorNight, alt: "Nova's lit sign and garden entrance at night" },
  sign: { src: signDusk, alt: "The Nova sign among the trees at dusk on Beach Road" },
  garden: { src: gardenNight, alt: "Garden tables under fairy lights at night" },
  catch: { src: catchPhoto, alt: "Today's catch: lobster, red snapper and other fresh fish on a plate" },
  catchTable: { src: catchTable, alt: "Lobster and fresh fish brought to the table to choose from" },
  fish: { src: snapper, alt: "Whole grilled red snapper" },
  prawns: { src: prawnSkewers, alt: "Grilled prawn skewers on a bed of vegetables" },
  grilledPrawns: { src: grilledPrawns, alt: "Grilled prawns served in the garden" },
  curry: { src: prawnCurry, alt: "Sri Lankan prawn curry with rice, salad and papadam" },
  platter: { src: crabPlatter, alt: "Crab and prawn platter for sharing" },
  lobster: { src: lobster, alt: "Grilled lobster and prawns" },
  roti: { src: roti, alt: "Basket of roti with salad and sauce" },
} satisfies Record<string, Photo>;

/**
 * AVIF is the smallest format but slow to encode. The dev server encodes images on demand,
 * so it uses WebP only to stay fast; production builds pre-encode both.
 */
export const imgFormats: ("avif" | "webp")[] = import.meta.env.DEV ? ["webp"] : ["avif", "webp"];
