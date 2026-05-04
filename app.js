const config = window.invitationConfig;

const app = document.getElementById("app");
const root = document.documentElement;

applyTheme(config.theme);
renderPage();
setupRevealAnimations();

function applyTheme(theme) {
  const { colors, fonts } = theme;

  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${toKebab(key)}`, value);
  });

  Object.entries(fonts).forEach(([key, value]) => {
    root.style.setProperty(`--font-${toKebab(key)}`, value);
  });
}

function renderPage() {
  const sections = config.sections;
  const visibility = config.visibility || {};

  toggleDisplay(
    document.getElementById("floatingAudioToggle"),
    sections.music && visibility.floatingAudioToggle !== false
  );

  if (sections.hero) {
    const node = cloneTemplate("hero-template");
    fillBindings(node, {
      ...config.brand,
      heroTitle: config.brand.names.join(" & "),
      eventDate: config.event.date,
      eventVenue: config.event.venue
    });
    toggleDisplay(node.querySelector(".hero__meta"), visibility.heroMeta !== false);
    toggleDisplay(node.querySelector('[data-bind="primaryCtaLabel"]'), visibility.heroPrimaryCta !== false);
    toggleDisplay(node.querySelector('[data-bind="secondaryCtaLabel"]'), visibility.heroSecondaryCta !== false);
    toggleDisplay(
      node.querySelector(".hero__actions"),
      visibility.heroPrimaryCta !== false || visibility.heroSecondaryCta !== false
    );
    setImage(node.querySelector('[data-image="heroImage"]'), config.assets.heroImage, "Hero image");
    app.appendChild(node);
  }

  if (sections.intro) {
    const node = cloneTemplate("intro-template");
    fillBindings(node, {
      introEyebrow: config.event.introEyebrow,
      introTitle: config.event.introTitle,
      introMessage: config.event.introMessage
    });
    app.appendChild(node);
  }

  if (sections.story) {
    const node = cloneTemplate("story-template");
    fillBindings(node, {
      storyEyebrow: config.event.storyEyebrow,
      storyTitle: config.event.storyTitle,
      storyText: config.event.storyText,
      messageTitle: config.event.messageTitle,
      messageBody: config.event.messageBody
    });
    toggleDisplay(node.querySelector(".message-card"), visibility.messageCard !== false);
    app.appendChild(node);
  }

  if (sections.details) {
    const node = cloneTemplate("details-template");
    fillBindings(node, config.details);
    node.id = "details";
    toggleDisplay(node.querySelectorAll(".detail-card")[0], visibility.detailsCeremony !== false);
    toggleDisplay(node.querySelectorAll(".detail-card")[1], visibility.detailsCelebration !== false);
    toggleDisplay(node.querySelectorAll(".detail-card")[2], visibility.detailsDressCode !== false);
    app.appendChild(node);
  }

  if (sections.gallery) {
    const node = cloneTemplate("gallery-template");
    fillBindings(node, {
      galleryEyebrow: config.gallery.eyebrow,
      galleryTitle: config.gallery.title
    });
    renderGallery(node.querySelector("#galleryGrid"), config.gallery.items);
    app.appendChild(node);
  }

  if (sections.music) {
    const node = cloneTemplate("music-template");
    fillBindings(node, {
      musicEyebrow: config.music.eyebrow,
      musicTitle: config.music.title,
      musicMessage: config.music.message,
      musicTrackTitle: config.music.trackTitle,
      musicTrackArtist: config.music.trackArtist
    });
    toggleDisplay(node.querySelector(".music-player__meta"), visibility.musicTrackMeta !== false);
    app.appendChild(node);
    setupAudio();
  }

  if (sections.rsvp) {
    const node = cloneTemplate("rsvp-template");
    node.id = "rsvp";
    fillBindings(node, {
      rsvpEyebrow: config.rsvp.eyebrow,
      rsvpTitle: config.rsvp.title,
      rsvpText: config.rsvp.text,
      rsvpPrimaryLabel: config.rsvp.primaryLabel,
      rsvpPrimaryUrl: config.rsvp.primaryUrl,
      rsvpSecondaryLabel: config.rsvp.secondaryLabel,
      rsvpSecondaryUrl: config.rsvp.secondaryUrl
    });
    toggleDisplay(node.querySelector('[data-bind="rsvpSecondaryLabel"]'), visibility.rsvpSecondaryAction !== false);
    app.appendChild(node);
  }

  if (sections.closing) {
    const node = cloneTemplate("closing-template");
    fillBindings(node, {
      closingEyebrow: config.closing.eyebrow,
      closingTitle: config.closing.title,
      closingText: config.closing.text
    });
    const closingImage = node.querySelector('[data-image="closingImage"]');
    toggleDisplay(closingImage, visibility.closingImage !== false);
    setImage(closingImage, config.closing.image, "Closing image");
    app.appendChild(node);
  }

  fillBindings(document.body, {
    brandingTag: config.brand.brandingTag
  });
}

function renderGallery(container, items) {
  const visibleItems = items.filter((item) => item.enabled !== false);

  if (visibleItems.length === 0) {
    const placeholder = document.createElement("article");
    placeholder.className = "gallery-card reveal";
    setImage(placeholder, "", "Gallery photo");
    container.appendChild(placeholder);
    return;
  }

  visibleItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = `gallery-card gallery-card--${item.ratio} reveal`;
    setImage(card, item.src, item.label);
    container.appendChild(card);
  });
}

function setupAudio() {
  const audio = document.getElementById("invitationAudio");
  const playButton = document.getElementById("playButton");
  const floatingButton = document.getElementById("floatingAudioToggle");
  const floatingLabel = floatingButton?.querySelector(".sound-pill__label");
  const progressBar = document.getElementById("progressBar");
  const currentTime = document.getElementById("currentTime");
  const duration = document.getElementById("duration");

  if (!audio || !playButton || !progressBar || !currentTime || !duration || !floatingButton || !floatingLabel) {
    return;
  }

  if (!config.music.src) {
    playButton.disabled = true;
    floatingButton.disabled = true;
    playButton.textContent = "Add Song";
    floatingLabel.textContent = "No Song";
    return;
  }

  audio.src = config.music.src;

  const syncButtonText = () => {
    const isPlaying = !audio.paused;
    playButton.textContent = isPlaying ? "Pause" : "Play";
    floatingLabel.textContent = isPlaying ? "Sound On" : "Sound Off";
  };

  const toggleAudio = async () => {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Audio playback failed.", error);
      }
    } else {
      audio.pause();
    }
    syncButtonText();
  };

  playButton.addEventListener("click", toggleAudio);
  floatingButton.addEventListener("click", toggleAudio);

  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    const progress = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    progressBar.value = String(progress);
    currentTime.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("ended", syncButtonText);

  progressBar.addEventListener("input", () => {
    if (!audio.duration) {
      return;
    }

    audio.currentTime = (Number(progressBar.value) / 100) * audio.duration;
  });
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function setImage(element, src, label) {
  if (!element) {
    return;
  }

  if (src) {
    element.style.backgroundImage = `linear-gradient(rgba(248, 243, 238, 0.12), rgba(248, 243, 238, 0.22)), url("${src}")`;
    element.classList.add("has-image");
  } else {
    element.classList.add("is-placeholder");
  }

  element.setAttribute("aria-label", label);

  if (!src) {
    const placeholder = document.createElement("span");
    placeholder.className = "placeholder-label";
    placeholder.textContent = label;
    element.appendChild(placeholder);
  }
}

function fillBindings(scope, values) {
  scope.querySelectorAll("[data-bind]").forEach((element) => {
    const key = element.dataset.bind;
    if (values[key] !== undefined) {
      element.textContent = values[key];
    }
  });

  scope.querySelectorAll("[data-bind-href]").forEach((element) => {
    const key = element.dataset.bindHref;
    if (values[key] !== undefined) {
      element.setAttribute("href", values[key]);
    }
  });
}

function cloneTemplate(id) {
  return document.getElementById(id).content.firstElementChild.cloneNode(true);
}

function formatTime(value) {
  if (!Number.isFinite(value)) {
    return "0:00";
  }

  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function toKebab(value) {
  return value.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
}

function toggleDisplay(element, shouldShow) {
  if (!element) {
    return;
  }

  element.hidden = !shouldShow;
}
