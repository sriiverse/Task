(function () {
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const backToTop = document.querySelector(".back-to-top");
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const main = document.getElementById("main");
  const footer = document.querySelector(".site-footer");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (main) main.inert = open;
    if (footer) footer.inert = open;
  }

  function isMenuOpen() {
    return toggle && toggle.getAttribute("aria-expanded") === "true";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!isMenuOpen());
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  function updateActiveNav() {
    const offset = (header ? header.offsetHeight : 0) + 24;
    let currentId = "home";

    sections.forEach(function (section) {
      const top = section.getBoundingClientRect().top;
      if (top - offset <= 0) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      const isActive = link.getAttribute("href") === "#" + currentId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle("is-visible", window.scrollY > 480);
  }

  window.addEventListener("scroll", function () {
    updateActiveNav();
    updateBackToTop();
  }, { passive: true });

  updateActiveNav();
  updateBackToTop();

  if (!reduceMotion) {
    const revealTargets = document.querySelectorAll(
      ".about-grid, .focus-strip, .skill-card, .project-card, .contact-grid"
    );

    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  const fields = {
    name: {
      el: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: function (value) {
        if (!value) return "Enter your name.";
        if (value.length < 2) return "Name must be at least 2 characters.";
        return "";
      }
    },
    email: {
      el: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: function (value) {
        if (!value) return "Enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return "Enter a valid email address.";
        }
        return "";
      }
    },
    subject: {
      el: document.getElementById("subject"),
      error: document.getElementById("subject-error"),
      validate: function (value) {
        if (!value) return "Enter a subject.";
        if (value.length < 3) return "Subject must be at least 3 characters.";
        return "";
      }
    },
    message: {
      el: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: function (value) {
        if (!value) return "Enter a message.";
        if (value.length < 12) return "Message must be at least 12 characters.";
        return "";
      }
    }
  };

  function setFieldError(field, message) {
    const wrapper = field.el.closest(".field");
    field.error.textContent = message;
    field.error.hidden = !message;
    wrapper.classList.toggle("is-invalid", Boolean(message));
    field.el.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateField(field) {
    const message = field.validate(field.el.value.trim());
    setFieldError(field, message);
    return !message;
  }

  function showStatus(type, html) {
    status.className = "form-status is-visible is-" + type;
    status.innerHTML = html;
  }

  Object.keys(fields).forEach(function (key) {
    const field = fields[key];
    if (!field.el) return;
    field.el.addEventListener("blur", function () {
      validateField(field);
    });
    field.el.addEventListener("input", function () {
      if (field.el.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      let firstInvalid = null;
      const allValid = Object.keys(fields).every(function (key) {
        const valid = validateField(fields[key]);
        if (!valid && !firstInvalid) firstInvalid = fields[key].el;
        return valid;
      });

      if (!allValid) {
        showStatus("error", "Please correct the highlighted fields and try again.");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      form.reset();
      Object.keys(fields).forEach(function (key) {
        setFieldError(fields[key], "");
      });

      showStatus(
        "success",
        "The form is valid. This site does not send messages to a server. Use the email, GitHub, or LinkedIn icons to continue."
      );
      status.focus();
    });
  }
})();
