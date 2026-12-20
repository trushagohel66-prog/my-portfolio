/* =========================================================================
   PERSONALIZATION CONFIGURATION (EDIT THIS SECTION ONLY TO CUSTOMIZE)
   ========================================================================= */
const CONFIG = {
  // Birthday person & date
  recipientName: "Beloved Star",
  birthdayDate: "November 29",

  // Surprise gate passcode (for celebration reveal only — not real security)
  password: "starlight",
  passwordHint: "The soft glow that shines brightest at midnight (default: starlight)",

  // Section 1 & 2 text
  gateTitle: "Unlock Your Midnight Surprise",
  gateSubtitle: "Prepared with starlight, rose petals, and warm birthday wishes.",
  heroIntro:
    "Tonight the stars shimmer a little brighter, rose petals drift across the midnight sky, and every chapter below is crafted to celebrate you.",

  // Section 3: Background music (place your MP3/WAV inside the music/ folder)
  music: {
    src: "music/birthday-melody.wav",
    title: "Midnight Birthday Waltz",
    artist: "Music Box Arrangement",
    defaultVolume: 0.65,
  },

  // Section 4: Celebration highlights
  celebrationHeadline: "Happy Birthday!",
  celebrationMessage:
    "May the year ahead bloom with fearless joy, velvety evenings, unforgettable adventures, and every quiet wish your heart holds dear.",
  celebrationHighlights: [
    {
      icon: "✦",
      title: "Radiant Spirit",
      text: "Here is to another year of lighting up every room with effortless warmth and grace.",
    },
    {
      icon: "✿",
      title: "Blooming Dreams",
      text: "May every dream you plant this season blossom into something extraordinary.",
    },
    {
      icon: "♥",
      title: "Endless Love",
      text: "Surrounded today and always by laughter, kindness, and cherished moments.",
    },
  ],

  // Section 5: 3D Gift Box surprise reveal
  giftSurprise: {
    badge: "Golden Birthday Keepsake",
    title: "A Year of Unforgettable Evenings",
    subtitle: "Redeemable Anytime &bull; Crafted Just for You",
    message:
      "Inside this velvet box is a promise for a candlelit celebration dinner, a spontaneous stargazing night, and a hundred new memories waiting to be made together.",
  },

  // Section 6: Photo Memory Gallery (replace files in images/ with your own photos)
  memories: [
    {
      src: "images/memory-1.jpg",
      title: "Rose-Gold Sparklers",
      date: "Placeholder Memory 01",
      category: "celebration",
      caption:
        "Golden sparks dancing under a twilight lavender sky—replace this placeholder with one of your favorite celebration photos.",
    },
    {
      src: "images/memory-2.jpg",
      title: "Velvet Twilight Roses",
      date: "Placeholder Memory 02",
      category: "moments",
      caption:
        "Deep burgundy blooms and warm amber fairy lights—swap in a cherished candid snapshot here.",
    },
    {
      src: "images/memory-3.jpg",
      title: "Lanterns Over Midnight Water",
      date: "Placeholder Memory 03",
      category: "dreams",
      caption:
        "Wishes rising softly into the night sky—customize this card with a dream trip or milestone.",
    },
    {
      src: "images/memory-4.jpg",
      title: "Candlelit Birthday Table",
      date: "Placeholder Memory 04",
      category: "celebration",
      caption:
        "Slender glowing candles and sweet celebrations—replace with a favorite birthday or dinner photo.",
    },
    {
      src: "images/memory-5.jpg",
      title: "Sealed Keepsake Note",
      date: "Placeholder Memory 05",
      category: "moments",
      caption:
        "A wax-sealed note tucked beside dried lavender—add a meaningful memory from your story.",
    },
    {
      src: "images/memory-6.jpg",
      title: "Starlit Rooftop Fireworks",
      date: "Placeholder Memory 06",
      category: "dreams",
      caption:
        "Toasting beneath blooming fireworks—replace with any joyful moment you want to remember forever.",
    },
  ],

  // Section 7: Special Personal Letter (edit paragraphs freely)
  letter: {
    date: "Written Under Midnight Stars",
    greeting: "Dearest Beloved Star,",
    paragraphs: [
      "Happy Birthday! Today is a quiet reminder of how deeply brighter the world feels simply because you are in it.",
      "This placeholder letter is ready for your own heartfelt words—whether you want to share a favorite inside joke, gratitude for the past year, or wishes for everything ahead.",
      "May your coming year bring gentle mornings, unforgettable laughter, courageous adventures, and moments that feel just like magic.",
    ],
    signature: "With all my warmest wishes, Always ♥",
  },

  // Section 10: Final Surprise
  finalSurprise: {
    title: "Shine Brightest This Year & Always",
    message:
      "Thank you for walking through this little midnight celebration. No matter where the next year takes you, may you always feel celebrated, cherished, and surrounded by starlight.",
    // Optional: set to e.g. "videos/birthday-video.mp4" if you add a personal video in videos/
    finalVideo: "",
  },
};

/* =========================================================================
   APPLICATION STATE & INITIALIZATION
   ========================================================================= */
const state = {
  unlocked: false,
  musicPlaying: false,
  musicMuted: false,
  giftOpened: false,
  letterOpened: false,
  letterTimerIds: [],
  activeFilter: "all",
  filteredMemories: [...CONFIG.memories],
  lightboxIndex: 0,
  lastFocusedBeforeLightbox: null,
  atmosphereMode: "full", // "full" | "gentle" | "reduced"
  celebrationAutoFired: false,
};

document.addEventListener("DOMContentLoaded", () => {
  applyConfiguration();
  initGate();
  initNavigation();
  initMusicPlayer();
  initCelebrationSection();
  initGiftBox();
  initGallery();
  initLetter();
  initCake();
  initFinalSurprise();
  initScrollReveal();
  initAmbientAndCelebrationCanvases();
});

/* =========================================================================
   POPULATE DYNAMIC CONTENT FROM CONFIG
   ========================================================================= */
function applyConfiguration() {
  document.title = `Happy Birthday, ${CONFIG.recipientName} ✦`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("gate-title", CONFIG.gateTitle);
  setText("gate-subtitle", CONFIG.gateSubtitle);
  setText("gate-hint-text", `Hint: ${CONFIG.passwordHint}`);
  setText("nav-brand-name", `For ${CONFIG.recipientName}`);
  setText("hero-date-text", `${CONFIG.birthdayDate} • A Special Day`);
  setText("hero-recipient-name", CONFIG.recipientName);
  setText("hero-intro-text", CONFIG.heroIntro);

  setText("music-track-title", CONFIG.music.title);
  setText("music-track-artist", CONFIG.music.artist);

  setText("celebration-heading", CONFIG.celebrationHeadline);
  setText("celebration-message", CONFIG.celebrationMessage);

  const highlightsEl = document.getElementById("celebration-highlights");
  if (highlightsEl) {
    highlightsEl.innerHTML = "";
    CONFIG.celebrationHighlights.forEach((item) => {
      const card = document.createElement("div");
      card.className = "highlight-card";

      const icon = document.createElement("span");
      icon.className = "highlight-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = item.icon;

      const h3 = document.createElement("h3");
      h3.textContent = item.title;

      const p = document.createElement("p");
      p.textContent = item.text;

      card.append(icon, h3, p);
      highlightsEl.appendChild(card);
    });
  }

  setText("gift-surprise-badge", CONFIG.giftSurprise.badge);
  setText("gift-surprise-title", CONFIG.giftSurprise.title);
  const giftSub = document.getElementById("gift-surprise-subtitle");
  if (giftSub) giftSub.innerHTML = CONFIG.giftSurprise.subtitle;
  setText("gift-surprise-message", CONFIG.giftSurprise.message);

  setText("letter-date", CONFIG.letter.date);
  setText("letter-greeting", CONFIG.letter.greeting);
  setText("letter-signature", CONFIG.letter.signature);

  setText("final-title", CONFIG.finalSurprise.title);
  setText("final-message", CONFIG.finalSurprise.message);
  setText("footer-recipient", `Happy Birthday, ${CONFIG.recipientName}`);

  // Optional final video
  const videoWrap = document.getElementById("final-video-wrap");
  const videoEl = document.getElementById("final-video");
  if (CONFIG.finalSurprise.finalVideo && videoWrap && videoEl) {
    videoEl.src = CONFIG.finalSurprise.finalVideo;
    videoWrap.hidden = false;
  }
}

/* =========================================================================
   SECTION 1: PASSWORD WELCOME GATE
   ========================================================================= */
function initGate() {
  const gateScreen = document.getElementById("gate-screen");
  const gateCard = gateScreen.querySelector(".gate-card");
  const form = document.getElementById("gate-form");
  const input = document.getElementById("password-input");
  const toggleBtn = document.getElementById("toggle-password-btn");
  const hintBtn = document.getElementById("hint-btn");
  const hintText = document.getElementById("gate-hint-text");
  const errorEl = document.getElementById("gate-error");

  toggleBtn.addEventListener("click", () => {
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    toggleBtn.setAttribute("aria-pressed", String(isPassword));
    toggleBtn.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  });

  hintBtn.addEventListener("click", () => {
    const willShow = hintText.hidden;
    hintText.hidden = !willShow;
    hintBtn.setAttribute("aria-expanded", String(willShow));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = input.value.trim().toLowerCase();
    const expected = CONFIG.password.trim().toLowerCase();

    if (entered === expected) {
      errorEl.textContent = "";
      unlockExperience();
    } else {
      errorEl.textContent =
        "Not quite that magic word! Tap 'Need a Hint?' below and try again.";
      gateCard.classList.remove("shake");
      // Force reflow to retrigger shake animation cleanly
      void gateCard.offsetWidth;
      gateCard.classList.add("shake");
      input.focus();
    }
  });
}

function unlockExperience() {
  if (state.unlocked) return;
  state.unlocked = true;

  const gateScreen = document.getElementById("gate-screen");
  const topNav = document.getElementById("top-nav");
  const musicDock = document.getElementById("music-dock");
  const main = document.getElementById("experience-main");
  const footer = document.getElementById("site-footer");

  gateScreen.classList.add("is-unlocking");
  document.body.classList.remove("is-locked");

  topNav.hidden = false;
  musicDock.hidden = false;
  main.hidden = false;
  footer.hidden = false;

  // Start background music after explicit user unlock click
  startMusicPlayback();

  // Welcome celebratory burst
  launchConfettiBurst(85);
  launchFireworkSalvo(3);

  setTimeout(() => {
    gateScreen.hidden = true;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("hero-name-heading")?.focus?.();
  }, 850);
}

/* =========================================================================
   NAVIGATION & ATMOSPHERE CONTROLS
   ========================================================================= */
function initNavigation() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  const links = navLinks.querySelectorAll(".nav-link");
  const atmosphereBtn = document.getElementById("atmosphere-btn");
  const atmosphereLabel = document.getElementById("atmosphere-label");

  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  const modes = [
    { key: "full", label: "Petals: On", reduced: false },
    { key: "gentle", label: "Glow: Soft", reduced: false },
    { key: "reduced", label: "Motion: Calm", reduced: true },
  ];
  let modeIdx = 0;

  atmosphereBtn.addEventListener("click", () => {
    modeIdx = (modeIdx + 1) % modes.length;
    const current = modes[modeIdx];
    state.atmosphereMode = current.key;
    atmosphereLabel.textContent = current.label;
    document.body.classList.toggle("reduced-motion", current.reduced);
  });

  // Highlight active section in nav
  const sections = document.querySelectorAll("main .section");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        links.forEach((l) => {
          l.classList.toggle("is-active", l.getAttribute("href") === `#${id}`);
        });
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* =========================================================================
   SECTION 3: BACKGROUND MUSIC PLAYER
   ========================================================================= */
let audioEl = null;

function initMusicPlayer() {
  audioEl = document.getElementById("bg-audio");
  const dock = document.getElementById("music-dock");
  const playBtn = document.getElementById("music-play-btn");
  const heroToggleBtn = document.getElementById("hero-music-toggle-btn");
  const muteBtn = document.getElementById("music-mute-btn");
  const volumeSlider = document.getElementById("music-volume");
  const volumePct = document.getElementById("music-volume-pct");
  const collapseBtn = document.getElementById("music-collapse-btn");

  audioEl.src = CONFIG.music.src;
  const initialVol = Math.round((CONFIG.music.defaultVolume ?? 0.65) * 100);
  volumeSlider.value = String(initialVol);
  volumePct.textContent = `${initialVol}%`;
  audioEl.volume = initialVol / 100;

  const togglePlay = () => {
    if (state.musicPlaying) {
      pauseMusicPlayback();
    } else {
      startMusicPlayback();
    }
  };

  playBtn.addEventListener("click", togglePlay);
  heroToggleBtn.addEventListener("click", togglePlay);

  muteBtn.addEventListener("click", () => {
    state.musicMuted = !state.musicMuted;
    audioEl.muted = state.musicMuted;
    muteBtn.textContent = state.musicMuted ? "🔇" : "🔊";
    muteBtn.setAttribute("aria-pressed", String(state.musicMuted));
    muteBtn.setAttribute("aria-label", state.musicMuted ? "Unmute music" : "Mute music");
  });

  volumeSlider.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    audioEl.volume = val / 100;
    volumePct.textContent = `${val}%`;
    if (val > 0 && state.musicMuted) {
      state.musicMuted = false;
      audioEl.muted = false;
      muteBtn.textContent = "🔊";
      muteBtn.setAttribute("aria-pressed", "false");
    }
  });

  collapseBtn.addEventListener("click", () => {
    const collapsed = dock.classList.toggle("is-collapsed");
    collapseBtn.setAttribute("aria-expanded", String(!collapsed));
  });
}

function updateMusicUI(isPlaying) {
  state.musicPlaying = isPlaying;
  const dock = document.getElementById("music-dock");
  const playBtn = document.getElementById("music-play-btn");
  const playIcon = playBtn.querySelector(".play-icon");
  const heroLabel = document.getElementById("hero-music-btn-label");

  dock.classList.toggle("is-playing", isPlaying);
  playBtn.setAttribute("aria-pressed", String(isPlaying));
  playBtn.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
  playIcon.textContent = isPlaying ? "❚❚" : "▶";
  if (heroLabel) {
    heroLabel.textContent = isPlaying ? "Pause Birthday Melody" : "Play Birthday Melody";
  }
}

function startMusicPlayback() {
  if (!audioEl) return;
  const playPromise = audioEl.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        updateMusicUI(true);
      })
      .catch(() => {
        updateMusicUI(false);
      });
  } else {
    updateMusicUI(true);
  }
}

function pauseMusicPlayback() {
  if (!audioEl) return;
  audioEl.pause();
  updateMusicUI(false);
}

/* =========================================================================
   SECTION 4: HAPPY BIRTHDAY CELEBRATION
   ========================================================================= */
function initCelebrationSection() {
  const section = document.getElementById("celebration-section");
  const fireworksBtn = document.getElementById("fireworks-btn");
  const confettiBtn = document.getElementById("confetti-btn");
  const grandBurstBtn = document.getElementById("grand-burst-btn");

  fireworksBtn.addEventListener("click", () => launchFireworkSalvo(4));
  confettiBtn.addEventListener("click", () => launchConfettiBurst(100));
  grandBurstBtn.addEventListener("click", () => {
    launchFireworkSalvo(6);
    launchConfettiBurst(140);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !state.celebrationAutoFired && state.unlocked) {
          state.celebrationAutoFired = true;
          launchFireworkSalvo(3);
          launchConfettiBurst(70);
        }
      });
    },
    { threshold: 0.45 }
  );

  observer.observe(section);
}

/* =========================================================================
   SECTION 5: INTERACTIVE 3D GIFT BOX
   ========================================================================= */
function initGiftBox() {
  const stageWrap = document.querySelector(".gift-stage-wrap");
  const triggerBtn = document.getElementById("gift-box-trigger");
  const box = document.getElementById("gift-box");
  const openBtn = document.getElementById("open-gift-btn");
  const rewrapBtn = document.getElementById("rewrap-gift-btn");
  const lockedState = document.getElementById("gift-locked-state");
  const unlockedState = document.getElementById("gift-unlocked-state");

  const setGiftOpen = (open) => {
    state.giftOpened = open;
    box.classList.toggle("is-opened", open);
    stageWrap.classList.toggle("is-opened", open);
    triggerBtn.setAttribute("aria-expanded", String(open));
    lockedState.hidden = open;
    unlockedState.hidden = !open;
    openBtn.hidden = open;
    rewrapBtn.hidden = !open;

    if (open) {
      launchConfettiBurst(85);
      launchFireworkSalvo(2);
    }
  };

  triggerBtn.addEventListener("click", () => setGiftOpen(!state.giftOpened));
  openBtn.addEventListener("click", () => setGiftOpen(true));
  rewrapBtn.addEventListener("click", () => setGiftOpen(false));
}

/* =========================================================================
   SECTION 6: PHOTO MEMORY GALLERY & LIGHTBOX
   ========================================================================= */
function initGallery() {
  const filterBtns = document.querySelectorAll(".filter-pill");
  const lightbox = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const backdrop = lightbox.querySelector("[data-lightbox-close]");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      state.activeFilter = btn.dataset.filter || "all";
      renderGallery();
    });
  });

  renderGallery();

  closeBtn.addEventListener("click", closeLightbox);
  backdrop.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => stepLightbox(-1));
  nextBtn.addEventListener("click", () => stepLightbox(1));

  // Keyboard navigation for Lightbox
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Mobile touch swipe inside Lightbox
  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 45) {
        stepLightbox(diff > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = "";

  state.filteredMemories =
    state.activeFilter === "all"
      ? [...CONFIG.memories]
      : CONFIG.memories.filter((m) => m.category === state.activeFilter);

  state.filteredMemories.forEach((memory, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.setAttribute("aria-label", `View memory: ${memory.title}`);

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "memory-thumb-wrap";

    const img = document.createElement("img");
    img.src = memory.src;
    img.alt = memory.title;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.alt = `${memory.title} (Add photo at ${memory.src})`;
    });

    const dateTag = document.createElement("span");
    dateTag.className = "memory-date-tag";
    dateTag.textContent = memory.date;

    thumbWrap.append(img, dateTag);

    const body = document.createElement("div");
    body.className = "memory-card-body";

    const h3 = document.createElement("h3");
    h3.textContent = memory.title;

    const p = document.createElement("p");
    p.textContent = memory.caption;

    body.append(h3, p);
    card.append(thumbWrap, body);
    card.addEventListener("click", () => openLightbox(idx, card));
    grid.appendChild(card);
  });
}

function openLightbox(index, triggerEl) {
  const lightbox = document.getElementById("lightbox");
  state.lastFocusedBeforeLightbox = triggerEl || document.activeElement;
  state.lightboxIndex = index;
  updateLightboxContent();
  lightbox.hidden = false;
  document.getElementById("lightbox-close").focus();
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.hidden = true;
  state.lastFocusedBeforeLightbox?.focus?.();
}

function stepLightbox(delta) {
  const total = state.filteredMemories.length;
  if (!total) return;
  state.lightboxIndex = (state.lightboxIndex + delta + total) % total;
  updateLightboxContent();
}

function updateLightboxContent() {
  const item = state.filteredMemories[state.lightboxIndex];
  if (!item) return;
  const img = document.getElementById("lightbox-img");
  img.src = item.src;
  img.alt = item.title;
  document.getElementById("lightbox-date").textContent = item.date;
  document.getElementById("lightbox-counter").textContent = `${state.lightboxIndex + 1} / ${state.filteredMemories.length}`;
  document.getElementById("lightbox-title").textContent = item.title;
  document.getElementById("lightbox-desc").textContent = item.caption;
}

/* =========================================================================
   SECTION 7: SPECIAL PERSONAL LETTER
   ========================================================================= */
function initLetter() {
  const envelope = document.getElementById("envelope-wrapper");
  const sealBtn = document.getElementById("wax-seal-btn");
  const toggleBtn = document.getElementById("toggle-envelope-btn");
  const sheet = document.getElementById("letter-sheet");
  const instantBtn = document.getElementById("letter-instant-btn");
  const replayBtn = document.getElementById("letter-replay-btn");

  const openLetter = () => {
    state.letterOpened = true;
    envelope.classList.add("is-open");
    sealBtn.setAttribute("aria-expanded", "true");
    toggleBtn.textContent = "Close the Letter";
    sheet.hidden = false;
    animateLetterParagraphs();
  };

  const closeLetter = () => {
    state.letterOpened = false;
    clearLetterTimers();
    envelope.classList.remove("is-open");
    sealBtn.setAttribute("aria-expanded", "false");
    toggleBtn.textContent = "Open the Letter";
    sheet.hidden = true;
  };

  sealBtn.addEventListener("click", openLetter);
  toggleBtn.addEventListener("click", () => {
    if (state.letterOpened) {
      closeLetter();
    } else {
      openLetter();
    }
  });

  instantBtn.addEventListener("click", revealAllLetterParagraphs);
  replayBtn.addEventListener("click", animateLetterParagraphs);
}

function clearLetterTimers() {
  state.letterTimerIds.forEach((id) => clearTimeout(id));
  state.letterTimerIds = [];
}

function animateLetterParagraphs() {
  clearLetterTimers();
  const bodyEl = document.getElementById("letter-body");
  const sigEl = document.getElementById("letter-signature");
  bodyEl.innerHTML = "";
  sigEl.classList.remove("is-revealed");

  const nodes = CONFIG.letter.paragraphs.map((text) => {
    const p = document.createElement("p");
    p.className = "letter-paragraph";
    p.textContent = text;
    bodyEl.appendChild(p);
    return p;
  });

  nodes.forEach((node, idx) => {
    const t = setTimeout(() => {
      node.classList.add("is-revealed");
      if (idx === nodes.length - 1) {
        const sigTimer = setTimeout(() => sigEl.classList.add("is-revealed"), 380);
        state.letterTimerIds.push(sigTimer);
      }
    }, 240 + idx * 650);
    state.letterTimerIds.push(t);
  });
}

function revealAllLetterParagraphs() {
  clearLetterTimers();
  document.querySelectorAll(".letter-paragraph").forEach((p) => p.classList.add("is-revealed"));
  document.getElementById("letter-signature")?.classList.add("is-revealed");
}

/* =========================================================================
   SECTION 8: INTERACTIVE BIRTHDAY CAKE
   ========================================================================= */
function initCake() {
  const candleBtns = document.querySelectorAll(".candle-btn");
  const blowAllBtn = document.getElementById("blow-all-btn");
  const relightAllBtn = document.getElementById("relight-all-btn");

  candleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const wasLit = btn.classList.contains("is-lit");
      setCandleLit(btn, !wasLit);
      updateCakeStatus(true);
    });
  });

  blowAllBtn.addEventListener("click", () => {
    candleBtns.forEach((btn, idx) => {
      setTimeout(() => {
        if (btn.classList.contains("is-lit")) {
          setCandleLit(btn, false);
        }
        if (idx === candleBtns.length - 1) {
          updateCakeStatus(true);
        }
      }, idx * 95);
    });
  });

  relightAllBtn.addEventListener("click", () => {
    candleBtns.forEach((btn) => setCandleLit(btn, true));
    updateCakeStatus(false);
  });

  updateCakeStatus(false);
}

function setCandleLit(btn, lit) {
  const num = btn.dataset.candle;
  if (lit) {
    btn.classList.remove("just-extinguished");
    btn.classList.add("is-lit");
    btn.setAttribute("aria-pressed", "true");
    btn.setAttribute("aria-label", `Candle ${num}, lit. Click to blow out`);
  } else {
    btn.classList.remove("is-lit");
    btn.classList.remove("just-extinguished");
    void btn.offsetWidth;
    btn.classList.add("just-extinguished");
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", `Candle ${num}, extinguished. Click to relight`);
  }
}

function updateCakeStatus(celebrateIfDone) {
  const allCandles = document.querySelectorAll(".candle-btn");
  const litCount = document.querySelectorAll(".candle-btn.is-lit").length;
  const badge = document.getElementById("candle-status-badge");
  const wishBanner = document.getElementById("wish-banner");

  if (litCount === 0) {
    badge.textContent = "All Candles Blown Out — Wish Made ✨";
    wishBanner.hidden = false;
    if (celebrateIfDone) {
      launchFireworkSalvo(5);
      launchConfettiBurst(120);
    }
  } else {
    badge.textContent = `${litCount} of ${allCandles.length} Candles Glowing`;
    wishBanner.hidden = true;
  }
}

/* =========================================================================
   SECTION 10: FINAL SURPRISE & RESTART EXPERIENCE
   ========================================================================= */
function initFinalSurprise() {
  const revealBtn = document.getElementById("reveal-final-btn");
  const panel = document.getElementById("final-reveal-panel");
  const encoreBtn = document.getElementById("final-fireworks-btn");
  const backToTopBtn = document.getElementById("back-to-top-btn");
  const restartBtn = document.getElementById("restart-btn");

  revealBtn.addEventListener("click", () => {
    revealBtn.hidden = true;
    panel.hidden = false;
    launchFireworkSalvo(7);
    launchConfettiBurst(160);
  });

  encoreBtn.addEventListener("click", () => {
    launchFireworkSalvo(6);
    launchConfettiBurst(110);
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  restartBtn.addEventListener("click", resetEntireExperience);
}

function resetEntireExperience() {
  // Reset interactive states cleanly
  document.getElementById("rewrap-gift-btn")?.click();

  if (state.letterOpened) {
    document.getElementById("toggle-envelope-btn")?.click();
  }

  document.getElementById("relight-all-btn")?.click();

  document.getElementById("reveal-final-btn").hidden = false;
  document.getElementById("final-reveal-panel").hidden = true;
  state.celebrationAutoFired = false;

  // Pause audio and bring back the welcome gate
  pauseMusicPlayback();

  state.unlocked = false;
  const gateScreen = document.getElementById("gate-screen");
  const topNav = document.getElementById("top-nav");
  const musicDock = document.getElementById("music-dock");
  const main = document.getElementById("experience-main");
  const footer = document.getElementById("site-footer");
  const passwordInput = document.getElementById("password-input");

  passwordInput.value = "";
  document.getElementById("gate-error").textContent = "";
  gateScreen.hidden = false;
  gateScreen.classList.remove("is-unlocking");
  document.body.classList.add("is-locked");

  topNav.hidden = true;
  musicDock.hidden = true;
  main.hidden = true;
  footer.hidden = true;

  window.scrollTo({ top: 0, behavior: "instant" });
  passwordInput.focus();
}

/* =========================================================================
   SCROLL REVEAL OBSERVER (Section 9)
   ========================================================================= */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal-on-scroll");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((el) => observer.observe(el));
}

/* =========================================================================
   SECTION 9: AMBIENT PETALS / HEARTS / STARS & FIREWORKS / CONFETTI CANVAS
   ========================================================================= */
const celebrationParticles = [];
const fireworks = [];
const sparkles = [];

function initAmbientAndCelebrationCanvases() {
  const ambientCanvas = document.getElementById("ambient-canvas");
  const celebCanvas = document.getElementById("celebration-canvas");
  const aCtx = ambientCanvas.getContext("2d");
  const cCtx = celebCanvas.getContext("2d");

  let width = 0;
  let height = 0;

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    ambientCanvas.width = width;
    ambientCanvas.height = height;
    celebCanvas.width = width;
    celebCanvas.height = height;
  };
  resize();
  window.addEventListener("resize", resize);

  // Ambient Stars, Petals, Floating Hearts
  const stars = Array.from({ length: 65 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.8 + Math.random() * 1.8,
    phase: Math.random() * Math.PI * 2,
    speed: 0.015 + Math.random() * 0.025,
  }));

  const petals = Array.from({ length: 24 }, () => createPetal(true));
  const hearts = Array.from({ length: 12 }, () => createFloatingHeart(true));

  function createPetal(randomY) {
    const colors = [
      "rgba(201, 29, 82, 0.48)",
      "rgba(234, 56, 111, 0.4)",
      "rgba(201, 166, 237, 0.44)",
      "rgba(230, 184, 162, 0.42)",
    ];
    return {
      x: Math.random() * window.innerWidth,
      y: randomY ? Math.random() * window.innerHeight : -20,
      size: 6 + Math.random() * 8,
      vy: 0.65 + Math.random() * 0.9,
      vx: -0.4 + Math.random() * 0.8,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      sway: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }

  function createFloatingHeart(randomY) {
    return {
      x: Math.random() * window.innerWidth,
      y: randomY ? Math.random() * window.innerHeight : window.innerHeight + 25,
      size: 9 + Math.random() * 9,
      vy: 0.45 + Math.random() * 0.65,
      drift: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.24,
    };
  }

  // Subtle interactive cursor sparkles
  let lastSparkleAt = 0;
  window.addEventListener("pointermove", (e) => {
    if (state.atmosphereMode === "reduced") return;
    const now = performance.now();
    if (now - lastSparkleAt < 45) return;
    lastSparkleAt = now;
    sparkles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 1.1,
      vy: -0.4 - Math.random() * 0.9,
      life: 1,
      size: 2 + Math.random() * 2.5,
      color: Math.random() > 0.5 ? "#f8dfd3" : "#eadcf9",
    });
  });

  function renderFrame() {
    // 1. Ambient Canvas
    aCtx.clearRect(0, 0, width, height);
    const isReduced = state.atmosphereMode === "reduced";
    const isGentle = state.atmosphereMode === "gentle";

    stars.forEach((s) => {
      if (!isReduced) s.phase += s.speed;
      const alpha = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
      aCtx.fillStyle = `rgba(248, 223, 211, ${alpha.toFixed(2)})`;
      aCtx.beginPath();
      aCtx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
      aCtx.fill();
    });

    if (!isReduced) {
      const petalLimit = isGentle ? 10 : petals.length;
      for (let i = 0; i < petalLimit; i++) {
        const p = petals[i];
        p.sway += 0.02;
        p.x += p.vx + Math.sin(p.sway) * 0.45;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y > height + 25) Object.assign(p, createPetal(false));

        aCtx.save();
        aCtx.translate(p.x, p.y);
        aCtx.rotate(p.angle);
        aCtx.fillStyle = p.color;
        aCtx.beginPath();
        aCtx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        aCtx.fill();
        aCtx.restore();
      }

      const heartLimit = isGentle ? 5 : hearts.length;
      for (let i = 0; i < heartLimit; i++) {
        const h = hearts[i];
        h.drift += 0.015;
        h.y -= h.vy;
        h.x += Math.sin(h.drift) * 0.35;
        if (h.y < -30) Object.assign(h, createFloatingHeart(false));

        aCtx.save();
        aCtx.fillStyle = `rgba(234, 56, 111, ${h.alpha})`;
        aCtx.font = `${h.size}px serif`;
        aCtx.fillText("♥", h.x, h.y);
        aCtx.restore();
      }
    }

    // 2. Celebration Canvas (Fireworks, Confetti, Sparkles)
    cCtx.clearRect(0, 0, width, height);

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.life -= 0.035;
      if (sp.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      cCtx.globalAlpha = sp.life;
      cCtx.fillStyle = sp.color;
      cCtx.beginPath();
      cCtx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
      cCtx.fill();
    }

    for (let i = celebrationParticles.length - 1; i >= 0; i--) {
      const cp = celebrationParticles[i];
      cp.x += cp.vx;
      cp.y += cp.vy;
      cp.vy += cp.gravity;
      cp.vx *= cp.drag;
      cp.rotation += cp.rotSpeed;
      cp.life -= cp.decay;

      if (cp.life <= 0 || cp.y > height + 40) {
        celebrationParticles.splice(i, 1);
        continue;
      }

      cCtx.save();
      cCtx.globalAlpha = Math.max(0, cp.life);
      cCtx.translate(cp.x, cp.y);
      cCtx.rotate(cp.rotation);
      cCtx.fillStyle = cp.color;
      if (cp.shape === "rect") {
        cCtx.fillRect(-cp.size / 2, -cp.size / 4, cp.size, cp.size * 0.55);
      } else {
        cCtx.beginPath();
        cCtx.arc(0, 0, cp.size * 0.45, 0, Math.PI * 2);
        cCtx.fill();
      }
      cCtx.restore();
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
      const fw = fireworks[i];
      fw.x += fw.vx;
      fw.y += fw.vy;
      fw.vy += 0.09;
      cCtx.globalAlpha = 1;
      cCtx.fillStyle = fw.color;
      cCtx.beginPath();
      cCtx.arc(fw.x, fw.y, 2.8, 0, Math.PI * 2);
      cCtx.fill();

      if (fw.vy >= 0 || fw.y <= fw.targetY) {
        explodeFirework(fw.x, fw.y, fw.color);
        fireworks.splice(i, 1);
      }
    }

    cCtx.globalAlpha = 1;
    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);
}

const CELEBRATION_COLORS = ["#f8dfd3", "#e6b8a2", "#ea386f", "#c9a6ed", "#ff9ec2", "#ffd6a5"];

function launchConfettiBurst(count = 80) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (let i = 0; i < count; i++) {
    celebrationParticles.push({
      x: w * (0.15 + Math.random() * 0.7),
      y: h * (0.1 + Math.random() * 0.25),
      vx: (Math.random() - 0.5) * 9,
      vy: -3 - Math.random() * 6,
      gravity: 0.16,
      drag: 0.99,
      size: 6 + Math.random() * 6,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.22,
      life: 1,
      decay: 0.008 + Math.random() * 0.006,
      shape: "rect",
      color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)],
    });
  }
}

function launchFireworkSalvo(count = 4) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const startX = w * (0.18 + Math.random() * 0.64);
      fireworks.push({
        x: startX,
        y: h + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(8.5 + Math.random() * 3.5),
        targetY: h * (0.16 + Math.random() * 0.3),
        color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)],
      });
    }, i * 240);
  }
}

function explodeFirework(x, y, baseColor) {
  const count = 42;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
    const speed = 1.8 + Math.random() * 4.4;
    celebrationParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.07,
      drag: 0.97,
      size: 3.5 + Math.random() * 3,
      rotation: 0,
      rotSpeed: 0,
      life: 1,
      decay: 0.016 + Math.random() * 0.01,
      shape: "circle",
      color: Math.random() > 0.35 ? baseColor : "#fff5ef",
    });
  }
}
