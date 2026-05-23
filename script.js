const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hasGSAP = typeof window.gsap !== "undefined";
const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";
const hasLenis = typeof window.Lenis !== "undefined";
const hasAOS = typeof window.AOS !== "undefined";
const hasSwiper = typeof window.Swiper !== "undefined";
const hasTyped = typeof window.Typed !== "undefined";
const hasParticles = typeof window.particlesJS !== "undefined";
const hasTradingView = typeof window.TradingView !== "undefined";
const CountUpClass = window.countUp?.CountUp || window.CountUp;

const inlineIconMap = {
  users: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" },
      { d: "M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" },
      { d: "M22 21v-2a4 4 0 0 0-3-3.87" },
      { d: "M16 3.13a4 4 0 0 1 0 7.75" }
    ]
  },
  "chart-line": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M3 3v18h18" },
      { d: "m7 14 4-4 3 3 5-7" }
    ]
  },
  clock: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" },
      { d: "M12 6v6l4 2" }
    ]
  },
  "graduation-cap": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "m2 10 10-5 10 5-10 5-10-5Z" },
      { d: "M6 12v5c3 3 9 3 12 0v-5" },
      { d: "M22 10v6" }
    ]
  },
  telegram: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M21.5 3.5 2.8 10.7c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.9 6c.2.7.1 1 1 .1l2.8-2.7 5.8 4.2c1.1.6 1.8.3 2.1-1L24 5.3c.4-1.6-.6-2.3-2.5-1.8Z" }
    ],
    fill: true
  },
  bullseye: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" },
      { d: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" },
      { d: "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" }
    ]
  },
  "money-bill-trend-up": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M3 6h18v12H3Z" },
      { d: "M7 12h.01" },
      { d: "M17 12h.01" },
      { d: "M9 15c2 1 4 1 6 0" },
      { d: "m13 9 2-2 2 2" },
      { d: "M15 7v5" }
    ]
  },
  "compass-drafting": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "m12.99 6.74 1.93 3.44" },
      { d: "m19.14 12.94-2.59-4.59a2 2 0 0 0-3.5 0L9.86 14" },
      { d: "m10 2 4 8" },
      { d: "m7 14 8 8" },
      { d: "M21 21H3" }
    ]
  },
  "chart-simple": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M4 19V9" },
      { d: "M12 19V5" },
      { d: "M20 19v-8" }
    ]
  },
  "layer-group": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "m12 4 8 4-8 4-8-4 8-4Z" },
      { d: "m4 12 8 4 8-4" },
      { d: "m4 16 8 4 8-4" }
    ]
  },
  "wave-square": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M3 12h3l2-6 4 12 2-6h4" }
    ]
  },
  "arrow-right-arrow-left": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M17 3l4 4-4 4" },
      { d: "M21 7H9" },
      { d: "M7 21l-4-4 4-4" },
      { d: "M3 17h12" }
    ]
  },
  coins: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M7 10c0 1.7 3.1 3 7 3s7-1.3 7-3-3.1-3-7-3-7 1.3-7 3Z" },
      { d: "M7 10v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4" },
      { d: "M3 7c0 1.3 2.2 2.4 5 2.8" },
      { d: "M3 7v4c0 1.2 1.9 2.3 4.5 2.7" }
    ]
  },
  "user-graduate": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "m2 8 10-5 10 5-10 5-10-5Z" },
      { d: "M6 10v4c0 2 2.7 4 6 4s6-2 6-4v-4" },
      { d: "M12 13v5" }
    ]
  },
  route: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M3 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" },
      { d: "M17 18a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" },
      { d: "M7 6h5a4 4 0 0 1 4 4v8" },
      { d: "M16 18h1" }
    ]
  },
  comments: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M7 10h10" },
      { d: "M7 14h6" },
      { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" }
    ]
  },
  instagram: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z" },
      { d: "M16.5 7.5h.01" },
      { d: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" }
    ]
  },
  "facebook-f": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9a1 1 0 0 1 1-1Z" }
    ],
    fill: true
  },
  "circle-play": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" },
      { d: "m10 9 5 3-5 3Z", fill: true }
    ]
  },
  bolt: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M13 2 4 14h6l-1 8 9-12h-6l1-8Z" }
    ],
    fill: true
  },
  brain: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M9.5 2a3.5 3.5 0 0 0-3.3 4.7A4 4 0 0 0 4 10.5 4 4 0 0 0 5.5 18a4 4 0 0 0 7 2 4 4 0 0 0 7-2 4 4 0 0 0 1.5-7.5 4 4 0 0 0-2.2-3.8A3.5 3.5 0 0 0 12.5 2" }
    ]
  },
  crosshairs: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 3v3" },
      { d: "M12 18v3" },
      { d: "M3 12h3" },
      { d: "M18 12h3" },
      { d: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" }
    ]
  },
  shield: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" }
    ]
  },
  "shield-halved": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" },
      { d: "M12 2v20" }
    ]
  },
  "shield-heart": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" },
      { d: "m12 15-2.2-2.1a1.9 1.9 0 0 1 2.7-2.7l.5.5.5-.5a1.9 1.9 0 1 1 2.7 2.7L12 15Z" }
    ]
  },
  star: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.8 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z" }
    ]
  },
  "earth-asia": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" },
      { d: "M13 2a14 14 0 0 1 0 20" },
      { d: "M8 5h4l2 3-1 2 2 2-1 4" }
    ]
  },
  bitcoin: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M10 3v18" },
      { d: "M14 3v18" },
      { d: "M7 7h7a3 3 0 0 1 0 6H7h8a3 3 0 0 1 0 6H7" }
    ]
  },
  "dollar-sign": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 2v20" },
      { d: "M17 6.5c0-1.9-2.2-3.5-5-3.5s-5 1.3-5 3.5 1.6 3 5 3.5 5 1.6 5 3.5-2.2 3.5-5 3.5-5-1.6-5-3.5" }
    ]
  },
  message: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" }
    ]
  },
  "code-branch": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" },
      { d: "M18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" },
      { d: "M6 9v3a6 6 0 0 0 6 6h3" },
      { d: "M18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" },
      { d: "M6 9v3a6 6 0 0 1 6-6h3" }
    ]
  },
  droplet: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M12 2s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11Z" }
    ]
  },
  headset: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M4 12a8 8 0 0 1 16 0" },
      { d: "M4 12v5a2 2 0 0 0 2 2h2v-7H6a2 2 0 0 0-2 2Z" },
      { d: "M20 12v5a2 2 0 0 1-2 2h-2v-7h2a2 2 0 0 1 2 2Z" }
    ]
  },
  square: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M5 5h14v14H5Z" }
    ]
  },
  "chevron-up": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "m18 15-6-6-6 6" }
    ]
  },
  "arrow-right": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M5 12h14" },
      { d: "m13 6 6 6-6 6" }
    ]
  },
  "arrow-trend-up": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M3 17 10 10 14 14 21 7" },
      { d: "M14 7h7v7" }
    ]
  },
  rocket: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M4.5 19.5c1.5-3 4.5-4.5 4.5-4.5" },
      { d: "m14 10 4 4" },
      { d: "M5 14c-1-5 4-10 9-11 2.5-.5 5 .5 5 .5s1 2.5.5 5c-1 5-6 10-11 9l-4 2Z" },
      { d: "M10 14 6 18" }
    ]
  },
  "paper-plane": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M21 3 3 11l7 2 2 7 9-17Z" },
      { d: "m10 13 11-10" }
    ]
  },
  gem: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "m6 3-3 6 9 12 9-12-3-6H6Z" },
      { d: "m3 9h18" },
      { d: "m9 3 3 6 3-6" }
    ]
  },
  "volume-xmark": {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M11 5 6 9H3v6h3l5 4V5Z" },
      { d: "m17 9 4 6" },
      { d: "m21 9-4 6" }
    ]
  },
  crown: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "m3 8 4 4 5-7 5 7 4-4-2 11H5L3 8Z" },
      { d: "M5 19h14" }
    ]
  },
  whatsapp: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M20 11.5A8.5 8.5 0 0 1 7.4 19l-4.4 1 1.2-4.1A8.5 8.5 0 1 1 20 11.5Z" },
      { d: "M9 8.8c.2-.5.4-.5.7-.5h.6c.2 0 .5 0 .7.5l.7 1.7c.2.4 0 .6-.1.8l-.4.5c-.1.1-.2.3 0 .6.2.4.9 1.5 2 2 .6.3 1 .2 1.2.1l.5-.6c.2-.2.4-.2.8-.1l1.6.8c.5.2.5.4.4.8-.1.4-.6 1.2-1 1.3-.4.1-.9.3-3-.5-2.6-1-4.2-3.8-4.3-4-.1-.2-1-1.4-1-2.7 0-1.3.7-2 .9-2.2Z" }
    ]
  },
  lock: {
    viewBox: "0 0 24 24",
    paths: [
      { d: "M7 11V8a5 5 0 0 1 10 0v3" },
      { d: "M5 11h14v10H5z" }
    ]
  }
};

function createInlineIcon(iconName) {
  const icon = inlineIconMap[iconName];

  if (!icon) {
    return null;
  }

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", icon.viewBox);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("class", `inline-icon inline-icon-${iconName}`);

  icon.paths.forEach((segment) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", segment.d);
    if (icon.fill || segment.fill) {
      path.setAttribute("fill", "currentColor");
      path.setAttribute("stroke", "none");
    } else {
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "1.9");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
    }
    svg.appendChild(path);
  });

  return svg;
}

function mountInlineIcons(root = document) {
  root.querySelectorAll("i").forEach((iconNode) => {
    const iconClass = Array.from(iconNode.classList).find((className) =>
      className.startsWith("fa-") && className !== "fa-solid" && className !== "fa-brands"
    );

    if (!iconClass) {
      return;
    }

    const iconName = iconClass.replace(/^fa-/, "");
    const replacement = createInlineIcon(iconName);

    if (!replacement) {
      return;
    }

    if (iconNode.parentElement?.classList.contains("mmfx-icon") || iconNode.parentElement?.classList.contains("feature-icon")) {
      replacement.classList.add("icon-box-svg");
    }

    if (iconNode.parentElement?.classList.contains("choose-card")) {
      replacement.classList.add("choose-card-svg");
    }

    if (iconNode.parentElement?.classList.contains("sticky-whatsapp")) {
      replacement.classList.add("sticky-whatsapp-svg");
    }

    iconNode.replaceWith(replacement);
  });
}

function shouldUseInlineFallbackIcons() {
  const probe = document.createElement("i");
  probe.className = "fa-solid fa-star";
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  probe.style.pointerEvents = "none";
  document.body.appendChild(probe);

  const fontFamily = window.getComputedStyle(probe).fontFamily || "";
  probe.remove();

  return !/Font Awesome/i.test(fontFamily);
}

let lenisInstance = null;
const body = document.body;
const loader = document.getElementById("site-loader");

if (body && shouldUseInlineFallbackIcons()) {
  mountInlineIcons();
}

const heroSection = document.querySelector(".mmfx-hero");
const elitePopup = document.getElementById("elite-popup");
const elitePopupBadge = document.getElementById("elite-popup-badge");
const elitePopupTitle = document.getElementById("elite-popup-title");
const elitePopupText = document.getElementById("elite-popup-text");
const elitePopupClose = document.querySelector(".elite-popup-close");
const elitePopupCta = document.querySelector(".elite-popup-btn");
const liveToast = document.getElementById("live-toast");
const liveToastFlag = document.getElementById("live-toast-flag");
const liveToastTitle = document.getElementById("live-toast-title");
const liveToastValue = document.getElementById("live-toast-value");

if (heroSection) {
  mountInlineIcons(heroSection);
}

if (body && loader) {
  body.classList.add("is-loading");
}

if (elitePopup) {
  const popupVariants = [
    {
      badge: "LIMITED VIP ACCESS",
      title: "Members Just Hit $1600 Profit",
      text: "VIP wins are stacking up. Now it's your turn to catch GBPUSD and Gold sniper setups with real-time entries."
    },
    {
      badge: "400+ PIPS TARGET FLOW",
      title: "Catch 400+ Pips Opportunities",
      text: "Join the private Telegram access for high-probability setups, cleaner execution, and stronger ROI potential."
    }
  ];

  const showPopup = () => {
    const popupIndex = Math.floor(Date.now() / 1000) % popupVariants.length;
    const variant = popupVariants[popupIndex];

    if (elitePopupBadge && elitePopupTitle && elitePopupText) {
      elitePopupBadge.textContent = variant.badge;
      elitePopupTitle.textContent = variant.title;
      elitePopupText.textContent = variant.text;
    }

    elitePopup.classList.add("is-visible");
    elitePopup.setAttribute("aria-hidden", "false");
    document.body.classList.add("popup-open");
  };

  const hidePopup = () => {
    elitePopup.classList.remove("is-visible");
    elitePopup.setAttribute("aria-hidden", "true");
    document.body.classList.remove("popup-open");
  };

  window.setTimeout(showPopup, 2200);

  elitePopupClose?.addEventListener("click", hidePopup);
  elitePopupCta?.addEventListener("click", hidePopup);
}

if (liveToast && liveToastFlag && liveToastTitle && liveToastValue) {
  const toastMessages = [
    { flag: "nz", title: "Ethan just hit target", value: "$310" },
    { flag: "gb", title: "Lucas booked GBPUSD profit", value: "$420" },
    { flag: "ae", title: "Ayaan caught the Gold move", value: "$580" },
    { flag: "ca", title: "Noah secured sniper entry", value: "$275" },
    { flag: "us", title: "Mason locked profit fast", value: "$360" }
  ];

  let toastIndex = 0;

  const renderToast = () => {
    const message = toastMessages[toastIndex];
    liveToastFlag.src = `https://flagcdn.com/w40/${message.flag}.png`;
    liveToastFlag.alt = `${message.flag.toUpperCase()} flag`;
    liveToastTitle.textContent = message.title;
    liveToastValue.textContent = message.value;
    liveToast.classList.add("is-visible");

    window.setTimeout(() => {
      liveToast.classList.remove("is-visible");
    }, 3200);

    toastIndex = (toastIndex + 1) % toastMessages.length;
  };

  window.setTimeout(renderToast, 1800);
  window.setInterval(renderToast, 5200);
}

if (hasGSAP && hasScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

if (!reduceMotion && hasLenis && hasGSAP && hasScrollTrigger) {
  lenisInstance = new Lenis({
    duration: 1.1,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.1,
    anchors: true
  });

  lenisInstance.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenisInstance.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();

    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -90 });
      return;
    }

    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });
});

if (hasAOS) {
  AOS.init({
    duration: 850,
    once: true,
    offset: 40,
    easing: "ease-out-cubic"
  });
}

if (hasSwiper && document.querySelector(".proof-swiper")) {
  new Swiper(".proof-swiper", {
    slidesPerView: 1,
    spaceBetween: 18,
    loop: true,
    speed: 900,
    autoplay: {
      delay: 2600,
      disableOnInteraction: false
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true
    }
  });
}

if (hasTyped && document.querySelector("#typed-text")) {
  new Typed("#typed-text", {
    strings: [
      "traders who want structure.",
      "GBPUSD and XAUUSD specialists.",
      "premium signal members with discipline."
    ],
    typeSpeed: 42,
    backSpeed: 20,
    backDelay: 1700,
    loop: true
  });
}

if (hasGSAP && hasScrollTrigger) {
  const revealItems = gsap.utils.toArray(".reveal");

  revealItems.forEach((item, index) => {
    gsap.fromTo(item, {
      opacity: 0,
      y: 30
    }, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      delay: index < 4 ? index * 0.08 : 0,
      scrollTrigger: {
        trigger: item,
        start: "top 88%",
        once: true
      }
    });
  });

  gsap.from("header > div", {
    y: -40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });

  if (!reduceMotion) {
    gsap.to(".mesh-orb", {
      yPercent: -12,
      xPercent: 8,
      repeat: -1,
      yoyo: true,
      duration: 8,
      ease: "sine.inOut",
      stagger: 0.8
    });
  }
}

document.querySelectorAll(".count-up").forEach((element) => {
  const targetValue = Number(element.dataset.count || 0);

  if (!CountUpClass) {
    element.textContent = targetValue;
    return;
  }

  const counter = new CountUpClass(element, targetValue, {
    duration: 2.2,
    useEasing: true
  });

  if (!hasScrollTrigger) {
    if (!counter.error) {
      counter.start();
    } else {
      element.textContent = targetValue;
    }
    return;
  }

  ScrollTrigger.create({
    trigger: element,
    start: "top 92%",
    once: true,
    onEnter: () => {
      if (!counter.error) {
        counter.start();
      } else {
        element.textContent = targetValue;
      }
    }
  });
});

if (hasParticles) {
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 54,
        density: {
          enable: true,
          value_area: 900
        }
      },
      color: {
        value: ["#E0A022", "#ffffff", "#7A530D"]
      },
      shape: {
        type: "circle"
      },
      opacity: {
        value: 0.3,
        random: true
      },
      size: {
        value: 2.2,
        random: true
      },
      line_linked: {
        enable: true,
        distance: 140,
        color: "#E0A022",
        opacity: 0.15,
        width: 1
      },
      move: {
        enable: true,
        speed: 1.2,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out"
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: {
          enable: true,
          mode: "grab"
        },
        onclick: {
          enable: false,
          mode: "push"
        },
        resize: true
      },
      modes: {
        grab: {
          distance: 180,
          line_linked: {
            opacity: 0.22
          }
        }
      }
    },
    retina_detect: true
  });
}

if (hasTradingView && document.getElementById("tradingview_gbpusd_chart")) {
  new TradingView.widget({
    autosize: true,
    symbol: "FX:GBPUSD",
    interval: "60",
    timezone: "Etc/UTC",
    theme: "dark",
    style: "1",
    locale: "en",
    enable_publishing: false,
    hide_top_toolbar: false,
    hide_legend: false,
    allow_symbol_change: true,
    save_image: false,
    studies: ["STD;RSI"],
    container_id: "tradingview_gbpusd_chart"
  });
}

function hideLoader() {
  if (!body || !loader) {
    return;
  }

  loader.classList.add("is-hidden");
  body.classList.remove("is-loading");

  window.setTimeout(() => {
    if (loader.parentNode) {
      loader.remove();
    }
  }, 700);
}

window.addEventListener("load", () => {
  window.setTimeout(hideLoader, reduceMotion ? 120 : 850);
});

window.setTimeout(hideLoader, 2600);
