// ---- LOADER ----
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 2200);
});

// ---- CURSOR ----
const cursor = document.getElementById("cursor");
const follower = document.getElementById("cursorFollower");
let mx = 0,
  my = 0,
  fx = 0,
  fy = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + "px";
  cursor.style.top = my + "px";
});
document
  .querySelectorAll(
    "a,button,.room-card,.offer-card,.menu-card,.amenity-item,.gallery-item",
  )
  .forEach((el) => {
    el.addEventListener("mouseenter", () => follower.classList.add("expand"));
    el.addEventListener("mouseleave", () =>
      follower.classList.remove("expand"),
    );
  });
function animFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + "px";
  follower.style.top = fy + "px";
  requestAnimationFrame(animFollower);
}
animFollower();

// ---- HEADER SCROLL ----
window.addEventListener("scroll", () => {
  document
    .getElementById("header")
    .classList.toggle("scrolled", window.scrollY > 60);
});

// ---- REVEAL ON SCROLL ----
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll(".reveal,.reveal-left,.reveal-right")
  .forEach((el) => observer.observe(el));

// ---- COUNT UP ----
function countUp(el, target) {
  let start = 0;
  const dur = 2000;
  const step = dur / target;
  const timer = setInterval(
    () => {
      start++;
      el.textContent = start;
      if (start >= target) clearInterval(timer);
    },
    step > 10 ? step : 10,
  );
}
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.count);
        countUp(el, target);
        statObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 },
);
document
  .querySelectorAll("[data-count]")
  .forEach((el) => statObserver.observe(el));

// ---- MOBILE NAV ----
function toggleMobileNav() {
  document.getElementById("mobileNav").classList.toggle("open");
  const bars = document.querySelectorAll("#hamburger span");
  document.getElementById("mobileNav").classList.contains("open")
    ? ((bars[0].style.transform = "rotate(45deg) translate(4px,4px)"),
      (bars[1].style.opacity = "0"),
      (bars[2].style.transform = "rotate(-45deg) translate(4px,-4px)"))
    : ((bars[0].style.transform = ""),
      (bars[1].style.opacity = ""),
      (bars[2].style.transform = ""));
}
function closeMobileNav() {
  document.getElementById("mobileNav").classList.remove("open");
}

// ---- MENU TABS ----
function switchTab(btn, id) {
  document
    .querySelectorAll(".menu-tab")
    .forEach((t) => t.classList.remove("active"));
  document
    .querySelectorAll(".menu-panel")
    .forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("panel-" + id).classList.add("active");
}

// ---- MODAL ----
function openModal(id) {
  const m = document.getElementById("modal-" + id);
  if (m) {
    m.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}
function closeModal(id) {
  const m = document.getElementById("modal-" + id);
  if (m) {
    m.classList.remove("open");
    document.body.style.overflow = "";
  }
}
function closeOnOutside(e, overlay) {
  if (e.target === overlay)
    (overlay.classList.remove("open"), (document.body.style.overflow = ""));
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document
      .querySelectorAll(".modal-overlay.open")
      .forEach((m) => m.classList.remove("open"));
    document.body.style.overflow = "";
  }
});

// ---- BOOKING ----
function submitBooking() {
  const ci = document.getElementById("checkin").value;
  const co = document.getElementById("checkout").value;
  if (!ci || !co) {
    showToast("Please select check-in and check-out dates.");
    return;
  }
  if (new Date(ci) >= new Date(co)) {
    showToast("Check-out must be after check-in.");
    return;
  }
  showToast("🎉 Request received! Our team will contact you shortly.");
  setTimeout(() => {
    document.getElementById("checkin").value = "";
    document.getElementById("checkout").value = "";
  }, 2000);
}

// ---- TOAST ----
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 4000);
}

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id === "#") return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    closeMobileNav();
  });
});

// ---- HERO VIDEO FALLBACK ----
document.querySelectorAll("video").forEach((v) => {
  v.addEventListener("error", () => {
    const wrap = v.closest(".hero-video-wrap");
    if (wrap) {
      wrap.style.background =
        "linear-gradient(135deg,#1a1714 0%,#2a2218 50%,#0f0d0b 100%)";
      v.remove();
    }
    const diningWrap = v.closest(".dining-video-wrap");
    if (diningWrap) {
      diningWrap.style.background = "#1a1714";
      v.remove();
    }
  });
});
