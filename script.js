/* ============================================================================
   CUSTOM TINTS - Vanilla JavaScript
   Production-ready interactions and animations
   ============================================================================ */

// ============================================================================
// INITIALIZATION & UTILITIES
// ============================================================================

/**
 * DOM ready - Initialize all interactions when DOM is loaded
 */
document.addEventListener("DOMContentLoaded", function () {
  initializeHeader();
  initializeMobileMenu();
  initializeScrollAnimations();
  initializeCounters();
  initializeComparison();
  initializeGallery();
  initializeForm();
  initializePlayButton();
  setCurrentYear();
});

/**
 * Utility: Show toast notification
 */
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

/**
 * Utility: Set current year in footer
 */
function setCurrentYear() {
  const yearElement = document.getElementById("copyright-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// ============================================================================
// HEADER - Scroll Effects
// ============================================================================

function initializeHeader() {
  const header = document.getElementById("site-header");
  let lastScrollY = 0;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    lastScrollY = currentScrollY;
  });
}

// ============================================================================
// MOBILE NAVIGATION
// ============================================================================

function initializeMobileMenu() {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", !isExpanded);
    navLinks.classList.toggle("open");
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    }
  });
}

// ============================================================================
// SCROLL REVEAL ANIMATIONS
// ============================================================================

function initializeScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    // Fallback for older browsers
    revealElements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((el) => observer.observe(el));
}

// ============================================================================
// ANIMATED COUNTERS
// ============================================================================

function initializeCounters() {
  const counterElements = document.querySelectorAll(".proof-item strong");

  if (!("IntersectionObserver" in window)) return;

  const observerOptions = {
    threshold: 0.5,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        animateCounter(entry.target);
        entry.target.dataset.animated = "true";
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  counterElements.forEach((el) => observer.observe(el));
}

/**
 * Animate a counter from 0 to target value
 */
function animateCounter(element) {
  const count = parseInt(element.dataset.count);
  const suffix = element.dataset.suffix || "";
  const duration = 2000;
  const steps = 60;
  const stepValue = count / steps;
  let currentValue = 0;
  const startTime = Date.now();

  function updateCounter() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);

    currentValue = Math.floor(count * progress);
    element.textContent = currentValue + suffix;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = count + suffix;
    }
  }

  updateCounter();
}

// ============================================================================
// BEFORE/AFTER COMPARISON SLIDER
// ============================================================================

function initializeComparison() {
  const shell = document.getElementById("comparison-shell");
  const range = document.getElementById("comparison-range");

  if (!shell || !range) return;

  function updateSlider(value) {
    shell.style.setProperty("--slider-position", value + "%");
  }

  range.addEventListener("input", (e) => {
    updateSlider(e.target.value);
  });

  // Handle mouse dragging on shell
  let isDragging = false;

  shell.addEventListener("mousedown", () => {
    isDragging = true;
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    const rect = shell.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const clampedValue = Math.max(0, Math.min(100, percentage));

    updateSlider(clampedValue);
    range.value = clampedValue;
  });

  // Touch support
  shell.addEventListener("touchstart", () => {
    isDragging = true;
  });

  document.addEventListener("touchend", () => {
    isDragging = false;
  });

  document.addEventListener("touchmove", (e) => {
    if (!isDragging) return;

    const touch = e.touches[0];
    const rect = shell.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const clampedValue = Math.max(0, Math.min(100, percentage));

    updateSlider(clampedValue);
    range.value = clampedValue;
  });
}

// ============================================================================
// GALLERY & MODAL
// ============================================================================

function initializeGallery() {
  const galleryItems = document.querySelectorAll(".gallery-item");
  const modal = document.getElementById("gallery-modal");
  const modalClose = document.querySelector(".modal-close");
  const modalImg = modal.querySelector("img");
  const modalTitle = modal.querySelector("h2");

  if (!modal || !galleryItems.length) return;

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const title = item.dataset.title || "Featured Project";
      const image = item.dataset.image;

      modalImg.src = image;
      modalImg.alt = title;
      modalTitle.textContent = title;

      modal.showModal();
    });
  });

  modalClose.addEventListener("click", () => {
    modal.close();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.close();
    }
  });

  // Keyboard close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modal.close();
    }
  });
}

// ============================================================================
// PLAY BUTTON - Toast Trigger
// ============================================================================

function initializePlayButton() {
  const playButton = document.querySelector(".play-button");

  if (!playButton) return;

  playButton.addEventListener("click", () => {
    const message = playButton.dataset.toast || "Play button clicked";
    showToast(message);
  });
}

// ============================================================================
// FORM HANDLING
// ============================================================================

function initializeForm() {
  const form = document.getElementById("quote-form");
  const statusElement = document.getElementById("form-status");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Collect form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Validate form
    if (!validateForm(data)) {
      statusElement.textContent = "Please fill in all required fields.";
      statusElement.style.color = "#ff6b6b";
      return;
    }

    // Show processing state
    statusElement.textContent = "Sending your request...";
    statusElement.style.color = "var(--blue-bright)";

    try {
      // Simulate form submission (replace with actual API endpoint)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Success state
      statusElement.textContent =
        "✓ Quote request received! We'll be in touch within 24 hours.";
      statusElement.style.color = "#00d084";

      // Reset form
      form.reset();

      // Clear message after 5 seconds
      setTimeout(() => {
        statusElement.textContent = "";
      }, 5000);
    } catch (error) {
      statusElement.textContent = "Error sending request. Please try again.";
      statusElement.style.color = "#ff6b6b";
    }
  });
}

/**
 * Validate form data
 */
function validateForm(data) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.name || !data.name.trim()) return false;
  if (!data.phone || !data.phone.trim()) return false;
  if (!data.email || !emailRegex.test(data.email)) return false;
  if (!data.service) return false;

  return true;
}

// ============================================================================
// SMOOTH SCROLL LINK HANDLING
// ============================================================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Don't prevent default for anchors with data attributes (like gallery items)
    if (this.hasAttribute("data-title")) {
      return;
    }

    if (href === "#") {
      e.preventDefault();
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    // Smooth scroll to target
    const headerHeight = document.querySelector(".site-header").offsetHeight;
    const targetPosition = target.offsetTop - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  });
});

// ============================================================================
// FAQ ACCORDION FUNCTIONALITY
// ============================================================================

document.addEventListener("DOMContentLoaded", function () {
  const details = document.querySelectorAll(".faq-list details");

  details.forEach((detail) => {
    detail.addEventListener("toggle", (e) => {
      // Close other open details (optional - remove if you want multiple open)
      if (e.target.open) {
        details.forEach((otherDetail) => {
          if (otherDetail !== detail && otherDetail.hasAttribute("open")) {
            otherDetail.removeAttribute("open");
          }
        });
      }
    });
  });
});

// ============================================================================
// PERFORMANCE OPTIMIZATION
// ============================================================================

/**
 * Lazy load images (for future implementation)
 */
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

/**
 * Preload hero video (optional performance enhancement)
 */
window.addEventListener("load", () => {
  const video = document.querySelector(".hero-video");
  if (video && video.canPlayType("video/mp4")) {
    video.play();
  }
});

// ============================================================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================================================

/**
 * Announce dynamic content changes to screen readers
 */
function announceToScreenReader(message) {
  const announcement = document.createElement("div");
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-live", "polite");
  announcement.setAttribute("aria-atomic", "true");
  announcement.textContent = message;
  announcement.style.position = "absolute";
  announcement.style.left = "-10000px";
  document.body.appendChild(announcement);

  setTimeout(() => announcement.remove(), 1000);
}

// ============================================================================
// ANALYTICS PLACEHOLDER
// ============================================================================

/**
 * Track page interactions (replace with actual analytics service)
 * Example: Google Analytics, Mixpanel, or custom solution
 */
function trackEvent(category, action, label) {
  // Placeholder for analytics tracking
  console.log(`Event: ${category} > ${action}`, label);

  // Uncomment and modify for your analytics service:
  // gtag('event', action, {
  //   'event_category': category,
  //   'event_label': label
  // });
}

/**
 * Track user interactions
 */
document.addEventListener("click", (e) => {
  if (e.target.closest(".button-primary")) {
    trackEvent("engagement", "cta_click", "primary_button");
  }
});

// ============================================================================
// ERROR HANDLING
// ============================================================================

/**
 * Global error handler
 */
window.addEventListener("error", (e) => {
  console.error("Global error:", e.error);
  // Log to error tracking service if needed
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener("unhandledrejection", (e) => {
  console.error("Unhandled promise rejection:", e.reason);
  // Log to error tracking service if needed
});

// ============================================================================
// EXPORT FOR TESTING (if needed)
// ============================================================================

// Uncomment if using modules:
// export { showToast, validateForm, animateCounter };
