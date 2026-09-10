/* =========================================================
   DORE C E — PORTFOLIO SCRIPT
   Modular sections: each feature is self-contained and only
   runs if its DOM target exists.
   ========================================================= */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------
     1. Loading screen
  --------------------------------------------------- */
  function initLoadingScreen() {
    const screen = document.getElementById("loading-screen");
    if (!screen) return;
    window.addEventListener("load", () => {
      setTimeout(() => screen.classList.add("hidden"), 500);
    });
  }

  /* ---------------------------------------------------
     2. Scroll progress bar
  --------------------------------------------------- */
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pct + "%";
    };
    document.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------------------------------------------------
     3. Navbar: scrolled state + mobile toggle + scroll spy
  --------------------------------------------------- */
  function initNavbar() {
    const navbar = document.getElementById("navbar");
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (!navbar) return;

    const onScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const isOpen = links.classList.toggle("open");
        toggle.classList.toggle("open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
      links.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          links.classList.remove("open");
          toggle.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Scroll spy
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((l) => document.getElementById(l.dataset.section))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((l) => l.classList.remove("active"));
              const active = navLinks.find((l) => l.dataset.section === entry.target.id);
              if (active) active.classList.add("active");
            }
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach((s) => spy.observe(s));
    }
  }

  /* ---------------------------------------------------
     4. Custom cursor + mouse glow
  --------------------------------------------------- */
  function initCursor() {
    if (window.matchMedia("(hover: none)").matches) return;
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    const glow = document.querySelector(".mouse-glow");
    if (!dot || !ring) return;

    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";
      if (glow) {
        glow.style.left = mouseX + "px";
        glow.style.top = mouseY + "px";
      }
    });

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);

    const hoverTargets = document.querySelectorAll("a, button, .project-card, .stat-card, .skill-group");
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("hover"));
      el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
    });
  }

  /* ---------------------------------------------------
     5. Particle background (lightweight canvas)
  --------------------------------------------------- */
  function initParticles() {
    const canvas = document.getElementById("particles");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let width, height;

    const colors = ["56,189,248", "99,102,241"];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    function createParticles() {
      const count = Math.min(60, Math.floor((width * height) / 26000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.4 + 0.15,
      }));
    }
    function tick() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }

    resize();
    createParticles();
    tick();
    window.addEventListener("resize", () => {
      resize();
      createParticles();
    });
  }

  /* ---------------------------------------------------
     6. Typing animation (hero role line)
  --------------------------------------------------- */
  function initTyping() {
    const el = document.getElementById("typed");
    if (!el) return;
    const roles = [
      "DevOps Engineer",
      "Cloud & IT Support",
      "AWS Certified Cloud Practitioner",
      "GCP Professional Cloud Architect",
    ];
    if (prefersReducedMotion) {
      el.textContent = roles[0];
      return;
    }
    let roleIndex = 0, charIndex = 0, deleting = false;

    function type() {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(type, 1400);
          return;
        }
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(type, deleting ? 40 : 75);
    }
    type();
  }

  /* ---------------------------------------------------
     7. Scroll reveal (fade / slide-up on entry)
  --------------------------------------------------- */
  function initScrollReveal() {
    const items = document.querySelectorAll("[data-animate]");
    if (!items.length) return;

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.dataset.delay ? parseInt(el.dataset.delay, 10) : 0;
            setTimeout(() => el.classList.add("in-view"), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ---------------------------------------------------
     8. Animated skill bars
  --------------------------------------------------- */
  function initSkillBars() {
    const items = document.querySelectorAll(".skill-item");
    if (!items.length) return;

    const fill = (el) => {
      const percent = el.dataset.percent || "0";
      const bar = el.querySelector(".skill-fill");
      if (bar) bar.style.width = percent + "%";
    };

    if (!("IntersectionObserver" in window)) {
      items.forEach(fill);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fill(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ---------------------------------------------------
     9. Counter animation (stats)
  --------------------------------------------------- */
  function initCounters() {
    const counters = document.querySelectorAll(".stat-number");
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseInt(el.dataset.count, 10) || 0;
      const duration = 1200;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      if (prefersReducedMotion) el.textContent = target;
      else requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => observer.observe(el));
  }

  /* ---------------------------------------------------
     10. Back to top button
  --------------------------------------------------- */
  function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;
    document.addEventListener(
      "scroll",
      () => btn.classList.toggle("visible", window.scrollY > 480),
      { passive: true }
    );
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------------------------------------------
     11. Contact form validation
  --------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const successEl = document.getElementById("formSuccess");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(field, message) {
      const row = field.closest(".form-row");
      const errorEl = form.querySelector(`.form-error[data-for="${field.id}"]`);
      row.classList.toggle("invalid", Boolean(message));
      if (errorEl) errorEl.textContent = message || "";
    }

    function validateField(field) {
      if (field.validity.valueMissing) {
        setError(field, "This field is required.");
        return false;
      }
      if (field.id === "email" && !emailRegex.test(field.value)) {
        setError(field, "Enter a valid email address.");
        return false;
      }
      if (field.hasAttribute("minlength") && field.value.trim().length < parseInt(field.getAttribute("minlength"), 10)) {
        setError(field, `Please enter at least ${field.getAttribute("minlength")} characters.`);
        return false;
      }
      setError(field, "");
      return true;
    }

    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.closest(".form-row").classList.contains("invalid")) validateField(field);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = Array.from(form.querySelectorAll("input, textarea"));
      const allValid = fields.map(validateField).every(Boolean);
      if (!allValid) {
        if (successEl) successEl.textContent = "";
        return;
      }
      // No backend wired up — this is a static site.
      if (successEl) successEl.textContent = "Message ready — connect a backend or emailjs to send it live.";
      form.reset();
    });
  }

  /* ---------------------------------------------------
     12. Footer year
  --------------------------------------------------- */
  function initFooterYear() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------
     Init
  --------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initLoadingScreen();
    initScrollProgress();
    initNavbar();
    initCursor();
    initParticles();
    initTyping();
    initScrollReveal();
    initSkillBars();
    initCounters();
    initBackToTop();
    initContactForm();
    initFooterYear();
  });
})();
