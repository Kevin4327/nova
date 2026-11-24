/** Header state, mobile navigation and scroll-aware active links. */

const header = document.querySelector<HTMLElement>("[data-header]");
const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
const panel = document.querySelector<HTMLElement>("[data-mobile-nav]");

/* ---------- Header background once the page scrolls ---------- */
if (header) {
  const update = () => header.toggleAttribute("data-scrolled", window.scrollY > 40);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- Mobile navigation ---------- */
if (toggle && panel && header) {
  const label = toggle.querySelector(".sr-only");
  let closeTimer: number | undefined;

  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    if (label) label.textContent = open ? "Close menu" : "Open menu";
    header.toggleAttribute("data-open", open);
    document.body.classList.toggle("nav-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    window.clearTimeout(closeTimer);
    if (open) {
      panel.hidden = false;
      requestAnimationFrame(() => panel.classList.add("is-open"));
    } else {
      panel.classList.remove("is-open");
      closeTimer = window.setTimeout(() => (panel.hidden = true), 400);
    }
    document.dispatchEvent(new CustomEvent(open ? "nova:lock" : "nova:unlock"));
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  panel.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
    // Keep focus inside the open menu
    if (e.key === "Tab" && toggle.getAttribute("aria-expanded") === "true") {
      const focusables = [toggle, ...panel.querySelectorAll<HTMLElement>("a")];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (mq) => mq.matches && setOpen(false));
}

/* ---------- Scroll-aware active section (homepage) ---------- */
const spyLinks = document.querySelectorAll<HTMLAnchorElement>("[data-spy]");
if (spyLinks.length) {
  const setActive = (id: string) =>
    spyLinks.forEach((a) => {
      const on = a.dataset.spy === id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });

  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  new Set([...spyLinks].map((a) => a.dataset.spy!)).forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
}
