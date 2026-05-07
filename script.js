const body = document.body;
const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const header = document.querySelector("[data-header]");

function closeNav() {
  body.classList.remove("nav-open");
  toggle?.setAttribute("aria-expanded", "false");
}

toggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("nav-open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeNav();
  }
});

function scrollToHash(hash, shouldUpdateHistory = true) {
  const target = document.querySelector(hash);
  if (!target) return;

  const headerOffset = header?.offsetHeight ?? 0;
  const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: Math.max(targetTop, 0), behavior: "smooth" });

  if (shouldUpdateHistory) {
    history.pushState(null, "", hash);
  }
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const anchor = event.currentTarget;
    if (!(anchor instanceof HTMLAnchorElement)) return;

    const hash = anchor.getAttribute("href");
    if (!hash || !document.querySelector(hash)) return;

    event.preventDefault();
    scrollToHash(hash);
  });
});

window.addEventListener("load", () => {
  if (window.location.hash) {
    window.setTimeout(() => scrollToHash(window.location.hash, false), 80);
  }
});

window.addEventListener("hashchange", () => {
  if (window.location.hash) {
    scrollToHash(window.location.hash, false);
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNav();
  }
});

const observer = new IntersectionObserver(
  ([entry]) => {
    header?.classList.toggle("is-scrolled", !entry.isIntersecting);
  },
  { threshold: 0.1 }
);

const hero = document.querySelector(".hero");
if (hero) {
  observer.observe(hero);
}

document
  .querySelectorAll(".perspective-section img.rotate-180, .perspective-section img.rotate-cw")
  .forEach((image) => {
    image.classList.remove("rotate-180", "rotate-cw");
    image.style.transform = "none";
  });
