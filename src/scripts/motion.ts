/**
 * Motion engine — Lenis smooth scroll + GSAP ScrollTrigger.
 *
 * Techniques used (epic-design catalogue):
 *  - Masked line reveal            [data-reveal="lines"]  (.split-line > .line-inner)
 *  - Fade-rise reveal              [data-reveal="fade"]
 *  - Bottom-up clip-path birth     [data-reveal="clip"]
 *  - Depth parallax                [data-parallax="<speed>"]
 *  - Hero perspective exit         [data-hero]
 *  - Word-by-word scroll lighting  .light-words
 *  - Pinned horizontal scroll      [data-hscroll]  (desktop, fine pointer only)
 *  - Circle iris expand            [data-iris]
 *
 * Everything is skipped when the user prefers reduced motion; content is visible by default
 * and the hidden start states only apply under html.js-motion.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce) {
  try {
    run();
  } catch (err) {
    // Never leave content hidden if something fails.
    root.classList.remove("js-motion");
    console.warn("[motion] disabled:", err);
  }
}

function run() {
  gsap.registerPlugin(ScrollTrigger);
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  /* ---------- Smooth scroll (desktop / fine pointers) ---------- */
  let lenis: Lenis | null = null;
  if (!coarse) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis!.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener("nova:lock", () => lenis!.stop());
    document.addEventListener("nova:unlock", () => lenis!.start());
  }

  // Smooth in-page anchors (respecting the fixed header)
  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || !lenis) return;
    const id = a.getAttribute("href")!;
    const target = id === "#" ? null : document.querySelector<HTMLElement>(id);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: id === "#home" ? 0 : -80, duration: 1.4 });
    history.replaceState(null, "", id);
  });

  /* ---------- Masked line reveal ---------- */
  gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
    const lines = el.querySelectorAll(".line-inner");
    const immediate = el.closest("[data-hero]") !== null;
    gsap.fromTo(lines, { yPercent: 110, y: 0 }, {
      yPercent: 0,
      duration: 1.3,
      ease: "expo.out",
      stagger: 0.09,
      delay: immediate ? 0.25 : 0,
      scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
    });
  });

  /* ---------- Fade-rise reveal ---------- */
  gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
    const immediate = el.closest("[data-hero]") !== null;
    gsap.fromTo(el, { opacity: 0, y: 28 }, {
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: "power3.out",
      delay: immediate ? 0.7 + Number(el.dataset.delay ?? 0) : Number(el.dataset.delay ?? 0),
      scrollTrigger: immediate ? undefined : { trigger: el, start: "top 90%", once: true },
    });
  });

  /* ---------- Clip-path birth (bottom-up) ---------- */
  gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
    gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.4,
      ease: "expo.out",
      delay: Number(el.dataset.delay ?? 0),
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  /* ---------- Depth parallax ---------- */
  if (!coarse) {
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0.2;
      gsap.fromTo(
        el,
        { yPercent: -speed * 50 },
        {
          yPercent: speed * 50,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
  }

  /* ---------- Hero: intro zoom + theatrical exit ---------- */
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (hero) {
    const media = hero.querySelector("[data-hero-media]");
    const content = hero.querySelector("[data-hero-content]");
    if (media) {
      gsap.fromTo(media, { scale: 1.18 }, { scale: 1.05, duration: 2.4, ease: "expo.out" });
      gsap.to(media, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      });
    }
    if (content) {
      gsap.to(content, {
        yPercent: -18,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "35% top", end: "bottom top", scrub: true },
      });
    }
  }

  /* ---------- Word-by-word scroll lighting ---------- */
  gsap.utils.toArray<HTMLElement>(".light-words").forEach((el) => {
    // Split text nodes into word spans, keeping any inline elements intact.
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);
    nodes.forEach((node) => {
      const frag = document.createDocumentFragment();
      node.textContent!.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) frag.append(part);
        else {
          const s = document.createElement("span");
          s.className = "w";
          s.textContent = part;
          frag.append(s);
        }
      });
      node.replaceWith(frag);
    });
    gsap.to(el.querySelectorAll(".w"), {
      opacity: 1,
      ease: "none",
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
    });
  });

  /* ---------- Pinned horizontal scroll (desktop) ---------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px) and (pointer: fine)", () => {
    gsap.utils.toArray<HTMLElement>("[data-hscroll]").forEach((section) => {
      const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
      if (!track) return;
      section.classList.add("hs-active");
      const distance = () => track.scrollWidth - window.innerWidth + 64;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      const bar = section.querySelector<HTMLElement>("[data-hscroll-progress]");
      if (bar) {
        gsap.fromTo(bar, { scaleX: 0 }, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      }
    });
    return () => document.querySelectorAll("[data-hscroll]").forEach((s) => s.classList.remove("hs-active"));
  });

  /* ---------- Circle iris expand ---------- */
  gsap.utils.toArray<HTMLElement>("[data-iris]").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "circle(18% at 50% 50%)" },
      {
        clipPath: "circle(75% at 50% 50%)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 85%", end: "center 45%", scrub: true },
      },
    );
  });

  // Recalculate after fonts and images settle
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
