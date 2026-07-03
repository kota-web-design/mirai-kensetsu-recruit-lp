document.documentElement.classList.add("js");

const SELECTORS = {
  menuButton: "[data-menu-button]",
  nav: "#global-nav",
  anchor: 'a[href^="#"]',
  faqButton: ".faq-item button",
  fadeUp: ".fade-up",
  hero: ".hero",
  entry: "#entry",
};

function closeMenu(menuButton) {
  document.body.classList.remove("is-menu-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "メニューを開く");
}

function openMenu(menuButton) {
  document.body.classList.add("is-menu-open");
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "メニューを閉じる");
}

function setupMobileMenu() {
  const menuButton = document.querySelector(SELECTORS.menuButton);
  const nav = document.querySelector(SELECTORS.nav);

  if (!menuButton || !nav) return;

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu(menuButton);
    } else {
      openMenu(menuButton);
    }
  });

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) closeMenu(menuButton);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu(menuButton);
  });
}

function setupSmoothScroll() {
  const links = document.querySelectorAll(SELECTORS.anchor);

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;

      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", id);
    });
  });
}

function setupFaq() {
  const buttons = document.querySelectorAll(SELECTORS.faqButton);

  buttons.forEach((button) => {
    const answerId = button.getAttribute("aria-controls");
    const answer = answerId ? document.getElementById(answerId) : null;
    if (!answer) return;

    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      answer.hidden = isOpen;
    });
  });
}

function setupFadeUp() {
  const targets = document.querySelectorAll(SELECTORS.fadeUp);

  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.16,
    },
  );

  targets.forEach((target) => observer.observe(target));
}

function setupStickyCta() {
  if (!("IntersectionObserver" in window)) return;

  const hero = document.querySelector(SELECTORS.hero);
  const entry = document.querySelector(SELECTORS.entry);

  const watchVisibility = (target, className) => {
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entryItem]) => {
        document.body.classList.toggle(className, entryItem.isIntersecting);
      },
      {
        rootMargin: "0px 0px -24% 0px",
        threshold: 0.08,
      },
    );

    observer.observe(target);
  };

  watchVisibility(hero, "is-hero-visible");
  watchVisibility(entry, "is-entry-visible");
}

function init() {
  setupMobileMenu();
  setupSmoothScroll();
  setupFaq();
  setupFadeUp();
  setupStickyCta();
}

document.addEventListener("DOMContentLoaded", init);
