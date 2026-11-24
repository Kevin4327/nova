/**
 * Photo registry.
 *
 * ⚠️ PLACEHOLDERS: every photo below is a free-licence stock image (see
 * src/assets/photos/CREDITS.md) used only so the design can be reviewed.
 * They are NOT Nova's food, staff or premises. Replace each file with the
 * restaurant's own photography (same filename = no code change) and update
 * the alt text, then set `placeholder: false`.
 */
import type { ImageMetadata } from "astro";
import hero from "@/assets/photos/hero.jpg";
import fish from "@/assets/photos/fish.jpg";
import prawns from "@/assets/photos/prawns.jpg";
import lobster from "@/assets/photos/lobster.jpg";
import platter from "@/assets/photos/platter.jpg";
import curry from "@/assets/photos/curry.jpg";
import catchPhoto from "@/assets/photos/catch.jpg";
import beach from "@/assets/photos/beach.jpg";
import dining from "@/assets/photos/dining.jpg";
import roti from "@/assets/photos/roti.jpg";

export interface Photo {
  src: ImageMetadata;
  alt: string;
  placeholder: boolean;
}

export const photos = {
  hero: { src: hero, alt: "Grilled seafood served on a table in warm evening light", placeholder: true },
  fish: { src: fish, alt: "Whole grilled fish with lime", placeholder: true },
  prawns: { src: prawns, alt: "Grilled prawns", placeholder: true },
  lobster: { src: lobster, alt: "Lobster dish", placeholder: true },
  platter: { src: platter, alt: "Seafood platter for sharing", placeholder: true },
  curry: { src: curry, alt: "Sri Lankan fish curry", placeholder: true },
  catch: { src: catchPhoto, alt: "Fresh fish on ice", placeholder: true },
  beach: { src: beach, alt: "Palm trees and golden sand on a Sri Lankan beach", placeholder: true },
  dining: { src: dining, alt: "Relaxed evening dining table", placeholder: true },
  roti: { src: roti, alt: "Sri Lankan flatbread", placeholder: true },
} satisfies Record<string, Photo>;

/**
 * AVIF is the smallest format but slow to encode. The dev server encodes images on demand,
 * so it uses WebP only to stay fast; production builds pre-encode both.
 */
export const imgFormats: ("avif" | "webp")[] = import.meta.env.DEV ? ["webp"] : ["avif", "webp"];
