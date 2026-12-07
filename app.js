(() => {
  "use strict";

  const WA_NUMBER = "971565768043";

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  /* ==================== 1. STICKY HEADER & MOBILE MENU ==================== */
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      setDrawerOpen(!mobileDrawer.classList.contains("is-open"));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* ==================== 2. CINEMATIC HERO SLIDESHOW ==================== */
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const slideDots = Array.from(document.querySelectorAll(".slide-dot"));
  let currentSlide = 0;
  let slideTimer = null;

  function goToSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === currentSlide));
    slideDots.forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
  }

  function startSlideshow() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6500);
  }

  slideDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.slide);
      goToSlide(idx);
      startSlideshow();
    });
  });

  if (slides.length > 1) {
    startSlideshow();
  }

  /* ==================== 3. HERO ONE-CLICK WHATSAPP BAR ==================== */
  const heroForm = document.getElementById("heroConciergeForm");
  if (heroForm) {
    heroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const service = document.getElementById("heroService")?.value || "Travel Inquiry";
      const destination = (document.getElementById("heroDestination")?.value || "").trim();
      const travelers = document.getElementById("heroTravelers")?.value || "2 Travelers";

      const lines = [
        "Hello FLY-HI TRAVELS! ✈️",
        "",
        `• Service: ${service}`,
        `• Destination: ${destination || "Open to recommendations"}`,
        `• Travelers: ${travelers}`,
        "",
        "Please share the best available options and quote. Thank you!"
      ];
      window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
    });
  }

  /* ==================== 4. DESTINATION REGION FILTER ==================== */
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const destCards = Array.from(document.querySelectorAll(".dest-card"));

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const region = pill.dataset.region;
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-selected", String(active));
      });

      destCards.forEach((card) => {
        const match = region === "all" || card.dataset.region === region;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  /* ==================== 5. DESTINATION DETAIL MODAL ==================== */
  const modal = document.getElementById("destModal");
  const modalClose = document.getElementById("modalClose");
  const modalImg = document.getElementById("modalImg");
  const modalVisa = document.getElementById("modalVisa");
  const modalTagline = document.getElementById("modalTagline");
  const modalTitle = document.getElementById("modalTitle");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalWaBtn = document.getElementById("modalWaBtn");

  function openDestModal(card) {
    if (!modal || !card) return;
    const country = card.dataset.country || "";
    const tagline = card.dataset.tagline || "";
    const visa = card.dataset.visa || "";
    const highlights = card.dataset.highlights || "";
    const img = card.dataset.img || "";

    modalImg.src = img;
    modalImg.alt = `${country} travel destination`;
    modalVisa.textContent = visa;
    modalTagline.textContent = tagline;
    modalTitle.textContent = country;
    modalHighlights.textContent = highlights;
    modalWaBtn.href = buildWhatsAppUrl(
      `Hello FLY-HI TRAVELS! ✈️\n\nI would love to plan a trip to ${country}.\nPlease share available packages, flight fares, hotel options, and visa details (${visa}).`
    );

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDestModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".btn-inspect").forEach((btn) => {
    btn.addEventListener("click", () => {
      openDestModal(btn.closest(".dest-card"));
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeDestModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDestModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDestModal();
      setDrawerOpen(false);
    }
  });

  /* ==================== 6. INTERACTIVE WHATSAPP TRIP BUILDER ==================== */
  const serviceChips = Array.from(document.querySelectorAll("#serviceChips .chip"));
  const builderForm = document.getElementById("tripBuilderForm");
  const builderName = document.getElementById("builderName");
  const builderDestination = document.getElementById("builderDestination");
  const builderDates = document.getElementById("builderDates");
  const builderTravelers = document.getElementById("builderTravelers");
  const builderNotes = document.getElementById("builderNotes");
  const waPreviewText = document.getElementById("waPreviewText");

  function composeBuilderMessage() {
    const selectedServices = serviceChips
      .filter((c) => c.classList.contains("is-selected"))
      .map((c) => c.dataset.value);

    const servicesText = selectedServices.length
      ? selectedServices.join(", ")
      : "General Travel Consultation";
    const name = (builderName?.value || "").trim();
    const destination = (builderDestination?.value || "").trim();
    const dates = (builderDates?.value || "").trim();
    const travelers = builderTravelers?.value || "2 Adults";
    const notes = (builderNotes?.value || "").trim();

    const lines = [
      "Hello FLY-HI TRAVELS! ✈️",
      name ? `My name is ${name}. I'd like to request a quote:` : "I'd like to request a travel quote:",
      "",
      `• Services: ${servicesText}`,
      `• Destination: ${destination || "Flexible / Need advice"}`,
      `• Travel Dates: ${dates || "Flexible"}`,
      `• Travelers: ${travelers}`
    ];

    if (notes) {
      lines.push(`• Notes: ${notes}`);
    }

    lines.push("", "Looking forward to your best recommendations!");
    return lines.join("\n");
  }

  function refreshPreview() {
    if (waPreviewText) {
      waPreviewText.textContent = composeBuilderMessage();
    }
  }

  serviceChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("is-selected");
      refreshPreview();
    });
  });

  [builderName, builderDestination, builderDates, builderTravelers, builderNotes].forEach((el) => {
    if (el) {
      el.addEventListener("input", refreshPreview);
      el.addEventListener("change", refreshPreview);
    }
  });

  refreshPreview();

  if (builderForm) {
    builderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = composeBuilderMessage();
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    });
  }

  /* ==================== 7. SCROLL REVEAL ANIMATIONS ==================== */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ==================== 8. FOOTER YEAR ==================== */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
