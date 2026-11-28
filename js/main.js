/** @format */

// ==========================================
// UI ELEMENTS
// ==========================================

const UI = {
  // Navigation
  menu: {
    button: document.querySelector(".menu-toggle"),
    navigation: document.querySelector(".site-nav"),
    closeButton: document.querySelector(".nav-close"),
  },

  // Scroll Reveal
  reveal: {
    elements: document.querySelectorAll(".reveal"),
  },

  // Counter
  counters: {
    elements: document.querySelectorAll("[data-count]"),
  },

  // Testimonials
  testimonials: {
    quote: document.querySelector("#quote"),
    name: document.querySelector("#quote-name"),
    role: document.querySelector("#quote-role"),
    image: document.querySelector("#quote-image"),
    prevButton: document.querySelector("#prev-quote"),
    nextButton: document.querySelector("#next-quote"),
  },

  // Back To Top
  backTop: document.querySelector(".back-top"),

  // Contact Form
  contactForm: {
    form: document.querySelector("#contact-form"),
    status: document.querySelector("#form-status"),
  },

  // Newsletter
  newsletter: {
    form: document.querySelector("#newsletter-form"),
    status: document.querySelector("#newsletter-status"),
  },
};

// ==========================================
// NAVIGATION
// ==========================================

function setMenu(open) {
  UI.menu.button.setAttribute("aria-expanded", String(open));
  UI.menu.navigation.classList.toggle("is-open", open);
}

UI.menu.button.addEventListener("click", () =>
  setMenu(UI.menu.button.getAttribute("aria-expanded") !== "true"),
);

// CLOSE THE MENU
UI.menu.closeButton.addEventListener("click", () => setMenu(false));

UI.menu.navigation
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

document.addEventListener("click", (event) => {
  if (
    !UI.menu.navigation.contains(event.target) &&
    !UI.menu.button.contains(event.target)
  ) {
    setMenu(false);
  }
});

// ==========================================
// SCROLL REVEAL
// ==========================================

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

UI.reveal.elements.forEach((element) => revealObserver.observe(element));

// ==========================================
// COUNTER
// ==========================================

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      // REVIEW FOR BETTER UNDERSTANDING

      const counter = entry.target;
      const target = Number(counter.dataset.count);
      const duration = 1500;
      const start = performance.now();

      function update(now) {
        const progress = Math.min((now - start) / duration, 1);

        counter.textContent = Math.floor(
          target * (1 - (1 - progress) ** 3),
        ).toLocaleString();

        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.6 },
);

UI.counters.elements.forEach((counter) => counterObserver.observe(counter));

// ==========================================
// TESTIMONIALS
// ==========================================

const testimonials = [
  {
    name: "Tim Cook",
    role: "Apple",
    quote:
      "The team at Glint understood our vision from the beginning and translated it into an experience that feels unmistakably ours.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Sundar Pichai",
    role: "Google",
    quote:
      "A thoughtful, talented team with a rare ability to turn ambitious ideas into clear and beautiful digital experiences.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Satya Nadella",
    role: "Microsoft",
    quote:
      "Glint brought clarity, creativity, and care to every part of the project. The result exceeded our expectations.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  },
];

let testimonialIndex = 0;

function showTestimonial(index) {
  testimonialIndex = (index + testimonials.length) % testimonials.length;

  const item = testimonials[testimonialIndex];


  UI.testimonials.quote.textContent = item.quote;
  UI.testimonials.name.textContent = item.name;
  UI.testimonials.role.textContent = item.role;
  UI.testimonials.image.src = item.image;
}

UI.testimonials.prevButton.addEventListener("click", () =>
  // REVIEW FOR BETTER UNDERSTANDING
  showTestimonial(testimonialIndex - 1),
);

UI.testimonials.nextButton.addEventListener("click", () =>
  // REVIEW FOR BETTER UNDERSTANDING
  showTestimonial(testimonialIndex + 1),
);

// ==========================================
// BACK TO TOP
// ==========================================

window.addEventListener("scroll", () =>
  UI.backTop.classList.toggle("is-visible", window.scrollY > 600),
);

// ==========================================
// CONTACT FORM
// ==========================================

UI.contactForm.form.addEventListener("submit", (event) => {
  event.preventDefault();

  UI.contactForm.status.textContent =
    "Thanks for reaching out. Connect a form handler to receive submissions.";

  event.currentTarget.reset();
});

// ==========================================
// NEWSLETTER
// ==========================================

UI.newsletter.form.addEventListener("submit", (event) => {
  event.preventDefault();

  UI.newsletter.status.textContent = "Thanks for subscribing.";

  event.currentTarget.reset();
});


