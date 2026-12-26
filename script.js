document.addEventListener("DOMContentLoaded", function () {
  /* ===== ЭФФЕКТ HEADER ПРИ СКРОЛЛЕ ===== */
  const siteHeader = document.getElementById("siteHeader");
  if (siteHeader) {
    window.addEventListener("scroll", function () {
      siteHeader.classList.toggle("scrolled", window.scrollY > 20);
    });
  }

  /* ===== МОБИЛЬНОЕ МЕНЮ ===== */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navLinks = mobileNav ? mobileNav.querySelectorAll("a") : [];

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      mobileNav.classList.toggle("active");
      const icon = menuToggle.querySelector("i");
      const isOpen = mobileNav.classList.contains("active");
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-xmark", isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      });
    });
  }

  /* ===== ФОТО ПО КОМНАТАМ ===== */
  const ROOM_PHOTOS = {
    bedroom: [
      "images/bedroom.jpg",
      "images/bedroom-2.jpg",
      "images/bedroom-3.jpg",
      "images/bedroom-4.jpg",
      "images/bedroom-5.jpg",
      "images/bedroom-6.jpg",
    ],
    living: [
      "images/living.jpg",
      "images/living-2.jpg",
      "images/living-3.jpg",
      "images/living-4.jpg",
      "images/living-5.jpg",
      "images/living-6.jpg",
    ],
    kitchen: [
      "images/kitchen.jpg",
      "images/kitchen-2.jpg",
      "images/kitchen-3.jpg",
      "images/kitchen-4.jpg",
      "images/kitchen-5.jpg",
    ],
    bath: [
      "images/bath.jpg",
      "images/bath-2.jpg",
      "images/bath-3.jpg",
      "images/bath-4.jpg",
      "images/bath-5.jpg",
    ],
    dining: [
      "images/dining.jpg",
      "images/dining-2.jpg",
      "images/dining-3.jpg",
      "images/dining-4.jpg",
      "images/dining-5.jpg",
    ],
    corridor: [
      "images/corridor.jpg",
      "images/corridor-2.jpg",
      "images/corridor-3.jpg",
      "images/corridor-4.jpg",
      "images/corridor-5.jpg",
    ],
  };

  /* ===== СЛАЙДЕР ОТЗЫВОВ ===== */
  const reviewsTrack = document.getElementById("reviewsTrack");
  const reviewsPrev = document.getElementById("reviewsPrev");
  const reviewsNext = document.getElementById("reviewsNext");
  const reviewsDots = document.getElementById("reviewsDots");

  if (reviewsTrack) {
    const slides = reviewsTrack.querySelectorAll(".review-slide");
    const slideCount = slides.length;

    if (reviewsDots) {
      for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement("button");
        dot.setAttribute("aria-label", "Отзыв " + (i + 1));
        dot.addEventListener("click", function () {
          scrollToSlide(i);
        });
        reviewsDots.appendChild(dot);
      }
    }

    const dots = reviewsDots ? reviewsDots.querySelectorAll("button") : [];

    function scrollToSlide(index) {
      const slide = slides[index];
      if (!slide) return;
      const scrollLeft = slide.offsetLeft - reviewsTrack.offsetLeft - 10;
      reviewsTrack.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }

    function getCurrentIndex() {
      let index = 0;
      let minDiff = Infinity;
      slides.forEach(function (slide, i) {
        const diff = Math.abs(
          slide.offsetLeft -
            reviewsTrack.offsetLeft -
            reviewsTrack.scrollLeft -
            10,
        );
        if (diff < minDiff) {
          minDiff = diff;
          index = i;
        }
      });
      return index;
    }

    function updateControls() {
      const index = getCurrentIndex();
      dots.forEach(function (dot, i) {
        dot.classList.toggle("active", i === index);
      });
      if (reviewsPrev) reviewsPrev.disabled = reviewsTrack.scrollLeft <= 2;
      if (reviewsNext) {
        reviewsNext.disabled =
          reviewsTrack.scrollLeft + reviewsTrack.clientWidth >=
          reviewsTrack.scrollWidth - 2;
      }
    }

    if (reviewsPrev) {
      reviewsPrev.addEventListener("click", function () {
        const index = getCurrentIndex();
        if (index > 0) scrollToSlide(index - 1);
      });
    }

    if (reviewsNext) {
      reviewsNext.addEventListener("click", function () {
        const index = getCurrentIndex();
        if (index < slideCount - 1) scrollToSlide(index + 1);
      });
    }

    reviewsTrack.addEventListener("scroll", updateControls);

    // Drag мышью
    let isDown = false;
    let startX = 0;
    let scrollLeftStart = 0;

    reviewsTrack.addEventListener("mousedown", function (e) {
      isDown = true;
      startX = e.pageX - reviewsTrack.offsetLeft;
      scrollLeftStart = reviewsTrack.scrollLeft;
      reviewsTrack.style.cursor = "grabbing";
    });

    document.addEventListener("mouseup", function () {
      if (!isDown) return;
      isDown = false;
      reviewsTrack.style.cursor = "grab";
    });

    reviewsTrack.addEventListener("mousemove", function (e) {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - reviewsTrack.offsetLeft;
      reviewsTrack.scrollLeft = scrollLeftStart - (x - startX) * 1.2;
    });

    reviewsTrack.style.cursor = "grab";

    // Клавиши ← →
    document.addEventListener("keydown", function (e) {
      const rect = reviewsTrack.getBoundingClientRect();
      const visible = rect.top < window.innerHeight && rect.bottom > 0;
      if (!visible) return;
      if (e.key === "ArrowLeft") {
        const index = getCurrentIndex();
        if (index > 0) scrollToSlide(index - 1);
      }
      if (e.key === "ArrowRight") {
        const index = getCurrentIndex();
        if (index < slideCount - 1) scrollToSlide(index + 1);
      }
    });

    updateControls();
  }

  /* ===== КАК ДОБРАТЬСЯ ===== */
  const directionsToggle = document.getElementById("directionsToggle");
  const directionsBlock = document.getElementById("directionsBlock");

  if (directionsToggle && directionsBlock) {
    directionsToggle.addEventListener("click", function () {
      const expanded =
        directionsToggle.getAttribute("aria-expanded") === "true";
      directionsToggle.setAttribute("aria-expanded", String(!expanded));
      directionsBlock.hidden = expanded;
    });
  }

  /* ===== АККОРДЕОН МАРШРУТОВ ===== */
  document.querySelectorAll(".accordion-header").forEach(function (header) {
    header.addEventListener("click", function () {
      const expanded = header.getAttribute("aria-expanded") === "true";
      const body = header.nextElementSibling;
      header.setAttribute("aria-expanded", String(!expanded));
      if (body) body.style.display = expanded ? "none" : "block";
    });
  });

  /* ===== ЛАЙТБОКС ===== */
  const lightbox = document.getElementById("lightbox");
  const lightboxOverlay = document.getElementById("lightboxOverlay");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxThumbs = document.getElementById("lightboxThumbs");

  let currentRoom = null;
  let currentIndex = 0;

  function openLightbox(room, title) {
    currentRoom = room;
    currentIndex = 0;
    lightboxTitle.textContent = title;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderLightbox();
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentRoom = null;
    currentIndex = 0;
    lightboxImage.src = "";
    lightboxThumbs.innerHTML = "";
  }

  function renderLightbox() {
    if (!currentRoom) return;
    const photos = ROOM_PHOTOS[currentRoom];
    if (!photos || !photos.length) return;

    lightboxImage.src = photos[currentIndex];
    lightboxImage.alt =
      lightboxTitle.textContent + " — фото " + (currentIndex + 1);
    lightboxCounter.textContent = currentIndex + 1 + " / " + photos.length;

    lightboxThumbs.innerHTML = "";
    photos.forEach(function (src, index) {
      const thumb = document.createElement("img");
      thumb.src = src;
      thumb.alt = lightboxTitle.textContent + " — миниатюра " + (index + 1);
      if (index === currentIndex) thumb.classList.add("active");
      thumb.addEventListener("click", function () {
        currentIndex = index;
        renderLightbox();
      });
      lightboxThumbs.appendChild(thumb);
    });
  }

  function showPrev() {
    if (!currentRoom) return;
    const photos = ROOM_PHOTOS[currentRoom];
    currentIndex = (currentIndex - 1 + photos.length) % photos.length;
    renderLightbox();
  }

  function showNext() {
    if (!currentRoom) return;
    const photos = ROOM_PHOTOS[currentRoom];
    currentIndex = (currentIndex + 1) % photos.length;
    renderLightbox();
  }

  document.querySelectorAll(".gallery-item").forEach(function (item) {
    item.addEventListener("click", function () {
      const room = item.getAttribute("data-room");
      const title = item.getAttribute("data-title") || "Галерея";
      if (room && ROOM_PHOTOS[room]) {
        openLightbox(room, title);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxOverlay) lightboxOverlay.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", showPrev);
  if (lightboxNext) lightboxNext.addEventListener("click", showNext);

  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });
});
