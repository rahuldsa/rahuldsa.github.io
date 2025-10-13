// ===== PORTFOLIO JS (MODULAR) =====
(function () {
  // ===== DOM ELEMENTS =====
  const darkModeToggle = document.getElementById("dark-mode-toggle");
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const header = document.querySelector(".header");
  const scrollToTopBtn = document.getElementById("scrollToTop");
  const contactForm = document.getElementById("contactForm");
  const skillBars = document.querySelectorAll(".skill-progress");
  const formMessage = document.getElementById("form-message");
  const typedText = document.getElementById("typed-text");
  const typedCursor = document.querySelector(".typed-cursor");

  // ===== DARK MODE TOGGLE =====
  function initDarkMode() {
    if (!darkModeToggle) return;
    const savedTheme = localStorage.getItem("theme");
    const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
    if (savedTheme === "dark" || (!savedTheme && prefersDarkScheme.matches)) {
      document.body.classList.add("dark-mode");
      const icon = darkModeToggle.querySelector("i");
      if (icon) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
      }
    }
    darkModeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const icon = darkModeToggle.querySelector("i");
      if (icon) {
        if (document.body.classList.contains("dark-mode")) {
          icon.classList.remove("fa-moon");
          icon.classList.add("fa-sun");
          localStorage.setItem("theme", "dark");
        } else {
          icon.classList.remove("fa-sun");
          icon.classList.add("fa-moon");
          localStorage.setItem("theme", "light");
        }
      }
    });
  }

  // ===== MOBILE MENU TOGGLE =====
  function initMobileMenu() {
    if (!hamburger || !navMenu) return;
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
    document.querySelectorAll(".nav-link").forEach((n) =>
      n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      })
    );
    hamburger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        hamburger.click();
      }
    });
  }

  // ===== HEADER SCROLL EFFECT =====
  function initHeaderScroll() {
    if (!header) return;
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }

  // ===== SCROLL TO TOP BUTTON =====
  function initScrollToTop() {
    if (!scrollToTopBtn) return;
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        scrollToTopBtn.classList.add("show");
      } else {
        scrollToTopBtn.classList.remove("show");
      }
    });
    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    scrollToTopBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        scrollToTopBtn.click();
      }
    });
  }

  // ===== SMOOTH SCROLLING FOR NAVIGATION LINKS =====
  function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const offset = header ? header.offsetHeight : 80;
          const top =
            targetElement.getBoundingClientRect().top +
            window.scrollY -
            offset +
            1;
          window.scrollTo({ top, behavior: "smooth" });
        }
      });
    });
  }

  // ===== ANIMATION ON SCROLL =====
  function initScrollAnimations() {
    const revealElements = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
      );
      revealElements.forEach((element) => {
        revealObserver.observe(element);
      });
    } else {
      revealElements.forEach((element) => {
        element.classList.add("active");
      });
    }
  }

  // ===== SKILL BAR ANIMATION =====
  function initSkillBars() {
    if (!skillBars || skillBars.length === 0) return;
    if ("IntersectionObserver" in window) {
      const skillObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const skillBar = entry.target;
              const width = skillBar.getAttribute("data-width");
              skillBar.style.width = width;
              skillObserver.unobserve(skillBar);
            }
          });
        },
        { threshold: 0.5 }
      );
      skillBars.forEach((bar) => {
        skillObserver.observe(bar);
      });
    } else {
      skillBars.forEach((bar) => {
        bar.style.width = bar.getAttribute("data-width");
      });
    }
  }

  // ===== TYPING ANIMATION FOR HERO =====
  function initTypingAnimation() {
    if (!typedText) return;
    const phrases = [
      "Full Stack Developer",
      "Backend Specialist",
      "AI Enthusiast",
    ];
    let phraseIndex = 0,
      charIndex = 0,
      isDeleting = false,
      delay = 80;

    function type() {
      const currentPhrase = phrases[phraseIndex];
      if (isDeleting) {
        charIndex--;
        typedText.textContent = currentPhrase.substring(0, charIndex);
      } else {
        charIndex++;
        typedText.textContent = currentPhrase.substring(0, charIndex);
      }
      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        delay = 1200;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 400;
      } else {
        delay = isDeleting ? 40 : 80;
      }
      setTimeout(type, delay);
    }
    type();
  }

  // ===== FORM VALIDATION =====
  function validateEmail(email) {
    // Simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  function showFormMessage(msg, isError = false) {
    if (formMessage) {
      formMessage.textContent = msg;
      formMessage.style.color = isError ? "#e53935" : "#1d63ff";
    }
  }

  // ===== FORM SUBMISSION =====
  function initContactForm() {
    if (!contactForm) return;
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // Get form data
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      // Validation
      if (name.length < 2) {
        showFormMessage("Please enter your name.", true);
        contactForm.name.focus();
        return;
      }
      if (!validateEmail(email)) {
        showFormMessage("Please enter a valid email address.", true);
        contactForm.email.focus();
        return;
      }
      if (subject.length < 2) {
        showFormMessage("Please enter a subject.", true);
        contactForm.subject.focus();
        return;
      }
      if (message.length < 10) {
        showFormMessage("Message should be at least 10 characters.", true);
        contactForm.message.focus();
        return;
      }

      // Simulate sending (replace with real API in production)
      showFormMessage("Sending...", false);
      setTimeout(() => {
        showFormMessage(
          `Thank you ${name}! Your message has been sent. I'll get back to you at ${email} soon.`
        );
        contactForm.reset();
      }, 900);
    });
  }

  // ===== INITIALIZATION =====
  document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.remove("no-js");
    initDarkMode();
    initMobileMenu();
    initHeaderScroll();
    initScrollToTop();
    initSmoothScrolling();
    initScrollAnimations();
    initSkillBars();
    initTypingAnimation();
    initContactForm();
    // Add reveal class to sections for animation
    document.querySelectorAll("section").forEach((section) => {
      section.classList.add("reveal");
    });
  });

  // ===== WINDOW LOAD EVENT =====
  window.addEventListener("load", () => {
    // Any load-dependent functionality
    // console.log("Portfolio loaded successfully!");
  });
})();
