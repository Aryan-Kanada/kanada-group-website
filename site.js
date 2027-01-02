"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const revealTargets = document.querySelectorAll(
  ".intro, .service-card, .project-card, .approach-visual, .approach-content, .contact-inner",
);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const writingHeadings = document.querySelectorAll(
  ".intro h2, .section-heading h2, .approach-content h2",
);

if (!reducedMotion && "IntersectionObserver" in window) {
  writingHeadings.forEach((heading) => {
    const label = heading.textContent.trim().replace(/\s+/g, " ");
    heading.setAttribute("aria-label", label);
    heading.replaceChildren();
    let word;

    Array.from(label).forEach((character, index) => {
      if (/\s/.test(character)) {
        heading.append(document.createTextNode(character));
        word = null;
        return;
      }

      if (!word) {
        word = document.createElement("span");
        word.className = "heading-word";
        word.setAttribute("aria-hidden", "true");
        heading.append(word);
      }

      const letter = document.createElement("span");
      letter.className = "heading-letter";
      letter.textContent = character;
      letter.style.transitionDelay = `${Math.min(index * 28, 840)}ms`;
      word.append(letter);
    });

    const mixer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    mixer.setAttribute("class", "letter-mixer");
    mixer.setAttribute("viewBox", "0 0 44 28");
    mixer.setAttribute("aria-hidden", "true");
    mixer.innerHTML = `
      <ellipse cx="17" cy="10" rx="8" ry="6" fill="#aeb9c8" stroke="#17385c" stroke-width="2"/>
      <path d="m12 6 9 8M24 14h8l7 5v4H23zM5 17h20l-2 6H5z" fill="#e9ad51" stroke="#17385c" stroke-width="2" stroke-linejoin="round"/>
      <path d="M32 16h4l3 3h-7z" fill="#d8e0e8"/>
      <circle cx="11" cy="24" r="3" fill="#273a55"/><circle cx="33" cy="24" r="3" fill="#273a55"/>
    `;
    heading.append(mixer);
    heading.classList.add("letter-heading", "letter-ready");
  });

  const writingObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-writing");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -5% 0px" });

  writingHeadings.forEach((heading) => writingObserver.observe(heading));
}

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => {
    target.classList.add("reveal-on-scroll");
    revealObserver.observe(target);
  });
}

const progressBar = document.querySelector(".scroll-progress span");
const siteHeader = document.querySelector(".site-header");

function updateScrollEffects() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0;

  if (progressBar) {
    progressBar.style.transform = `scaleX(${progress})`;
  }

  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", scrollTop > 12);
  }
}

updateScrollEffects();
window.addEventListener("scroll", updateScrollEffects, { passive: true });
window.addEventListener("resize", updateScrollEffects);

const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']:not(.nav-contact)"));
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (navLinks.length && "IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.25, 0.5] });

  navSections.forEach((section) => navObserver.observe(section));
}

const spotlightCards = document.querySelectorAll(".service-card, .project-card");

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  spotlightCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--card-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--card-y", `${event.clientY - bounds.top}px`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--card-x", "50%");
      card.style.setProperty("--card-y", "50%");
    });
  });
}

const hero = document.querySelector(".hero");
const heroArt = document.querySelector(".hero-art");

if (hero && heroArt && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
    heroArt.style.setProperty("--parallax-x", `${x}px`);
    heroArt.style.setProperty("--parallax-y", `${y}px`);
  });

  hero.addEventListener("pointerleave", () => {
    heroArt.style.setProperty("--parallax-x", "0px");
    heroArt.style.setProperty("--parallax-y", "0px");
  });
}
