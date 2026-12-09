const CONFIG = {
  names: { recipient: "Bestie", sender: "Your Name" },
  media: {
    mascots: {
      happy: "/assets/kitten-smiling.png",
      shy: "/assets/kitten-shy.png",
      grumpy: "/assets/kitten-grumpy.png",
    },
    photos: ["/assets/photobooth-1.svg", "/assets/photobooth-2.svg", "/assets/photobooth-3.svg"],
    song: "/assets/song.mp3",
  },
  question: {
    title: "Are we best friends? 💿",
    subtitle: "I made a little something just for you.",
    yes: "YES",
    no: "NO",
    yesResponse: "I knew it! 🎉",
    noResponses: ["Are you sure? 🥺", "Wrong answer 😤", "Think again...", "I'm telling everyone you said no 😭", "Okay last chance..."],
    mascotAlt: "A kitten knight with silver armor, a pink bow, and a sword",
    noHint: "Choose wisely. The cute button is right there.",
    lastHint: "Last chance! There is only one correct answer.",
    yesHint: "The YES button is getting suspiciously persuasive...",
    transitionText: "I knew it! 🎉",
    transitionSubtitle: "Okay, let's make this official...",
    buttonYesAria: "Yes, we are best friends",
    buttonNoAria: "No",
    screenNames: ["Question", "Captured memories", "Song", "Gift"],
  },
  memories: {
    title: "Captured memories",
    subtitle: "A tiny rewind of my favorite us-things.",
    captions: ["The kind of day I want on repeat", "Laughing until absolutely nothing made sense", "My favorite human, always"],
    photoAlt: "Replaceable photo booth strip",
    photoHint: "tap to peek closer",
    modalAlt: "Photo booth memory",
  },
  song: {
    title: "A song that reminds me of us",
    subtitle: "Press play and pretend we're in a movie montage.",
    name: "A little song for you",
    artist: "Your favorite memory soundtrack",
    trackKicker: "A PERSONAL SOUNDTRACK",
    discLabel: "BFF",
    discSubLabel: "mix",
    missing: "Add your song as /assets/song.mp3 to make this player sing.",
    error: "This song isn't ready yet. Add /assets/song.mp3 and refresh.",
    play: "Play song",
    pause: "Pause song",
    progress: "Song progress",
    elapsed: "0:00",
    duration: "--:--",
  },
  gift: {
    title: "A little gift for you 🎁",
    subtitle: "All the little ways I wanted to say: you're my person.",
    boxesTitle: "Three little gifts",
    openBox: "Open this gift",
    giftKittenAlt: "The smiling kitten knight peeking out of a gift",
    giftBoxes: [
      { title: "A little love", reveal: "A tiny reminder: you are loved more than you know." },
      { title: "Bestie magic", reveal: "Your friendship makes ordinary days feel like the best ones." },
      { title: "A forever promise", reveal: "No matter what, your kitten knight is always on your team." },
    ],
    scratchTitle: "A tiny surprise",
    scratchSubtitle: "Rub the card to uncover your message.",
    scratchMessage: "Bestie, you make ordinary days feel like the good part of a movie.",
    scratchPrompt: "Scratch here",
    couponsTitle: "Bestie coupons",
    couponsSubtitle: "Redeem whenever you need a little extra me-time.",
    couponButton: "Redeem",
    couponUsed: "Used",
    coupons: [
      { title: "One free coffee ☕", detail: "A little coffee date, on me." },
      { title: "Movie night 🍿", detail: "You pick the movie and the snacks." },
      { title: "1 hour of listening to your drama 🙊", detail: "No judgment, just listening." },
      { title: "A big hug 🤗", detail: "Redeem whenever you need one." },
    ],
    lettersTitle: "Open when...",
    lettersSubtitle: "Little notes for the days that need one.",
    letters: [
      { prompt: "you're sad", body: "I'm so sorry today feels heavy. You don't have to make it better right now. I'm here with you, and you are loved exactly as you are." },
      { prompt: "you're stressed", body: "Take one little breath. You don't have to solve everything all at once. I'm proud of you for getting through today, and I can help with the next bit." },
      { prompt: "you miss me", body: "Consider this a long-distance squeeze. Think of one silly thing we laughed about and let it make your day softer. I'm always just a message away." },
    ],
    letterEyebrow: "A note from",
    letterSignoff: "always yours,",
    certificateTitle: "Best Friend of the Year 🏆",
    certificateSubtitle: "This very official award goes to",
    certificateMessage: "For being my person, my safe place, and my favorite plot twist.",
    certificateSeal: "BESTIES\nFOREVER",
    certificateFooter: "This certificate is forever, even on your weird days.",
    restart: "Read it again",
    finalLetter: {
      title: "One last little letter",
      button: "Open your friendship letter",
      eyebrow: "Just between us",
      body: "Thank you for being my safe place, my biggest laugh, and the person who makes every chapter better. I hope you always remember how loved you are. Whatever adventures come next, I will be cheering for you—with a sword, a pink bow, and all my heart.",
    },
    finalLetterSignoff: "Forever your bestie,",
  },
  labels: {
    brand: "for my favorite person",
    progress: "A little gift, screen",
    next: "Next little surprise",
    previous: "Back",
    close: "Close",
    questionEyebrow: "a tiny question for",
    memoriesEyebrow: "little snapshots, big feelings",
    songEyebrow: "side A: us",
    giftEyebrow: "wrapped up in a little love",
    memoriesHint: "tap to peek closer",
    giftSectionEyebrow: "wrapped up in a little love",
    boxEyebrow: "wrapped up in a little love",
    scratchEyebrow: "secret message inside",
    couponsEyebrow: "good for one very good day",
    lettersEyebrow: "tiny envelopes for later",
    certificateEyebrow: "one very official thing",
    certificateNote: "This certificate is forever, even on your weird days.",
    couponNumber: "COUPON NO.",
    passLabel: "BFF\nPASS",
    albumLabel: "OUR PHOTO STRIP",
    decorativeHeart: "♥",
    photoCaption: "Photo booth memory",
    cursorSparkles: ["✦", "·"],
    screenNavigation: "Screen navigation",
    enlargeMemory: "Enlarge memory",
    openedBox: "Gift opened",
    yesCelebrationAlt: "The smiling kitten knight celebrating with hearts",
  },
};

const SCREEN_COUNT = 4;
const app = document.querySelector("#gift-app");
let currentScreen = 0;
let noCount = 0;
let yesScale = 1;
const openedGifts = new Set();
let scratchRevealed = false;
const redeemed = new Set();
let audio;
let lastSparkleAt = 0;
let mascotVibrationTimer;

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));
const safeText = (value) => escapeHtml(value);
const formatTime = (seconds) => Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}` : "0:00";

function shell(content, { showProgress = true } = {}) {
  const progress = showProgress ? `
    <div class="progress-line" aria-label="${safeText(CONFIG.labels.progress)} ${currentScreen + 1} of ${SCREEN_COUNT}"><span style="--progress:${((currentScreen + 1) / SCREEN_COUNT) * 100}%"></span></div>
    <p class="step-count">${safeText(CONFIG.labels.progress)} ${currentScreen + 1} / ${SCREEN_COUNT}</p>` : "";
  app.innerHTML = `<div class="scene">
    <div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
    <div class="edge-decoration" aria-hidden="true">
      <svg class="ornament-definitions" xmlns="http://www.w3.org/2000/svg">
        <symbol id="bestie-lace-corner" viewBox="0 0 180 180">
          <path class="lace-edge" fill="none" stroke="#ad925f" stroke-opacity=".62" stroke-width="1.3" d="M4 5H176M5 4V176" />
          <path class="lace-loop" fill="none" stroke="#ad925f" stroke-opacity=".54" stroke-width="1.05" stroke-linecap="round" d="M10 15C26 15 26 29 10 29S-6 43 10 43 26 57 10 57 -6 71 10 71 26 85 10 85" />
          <path class="lace-loop" fill="none" stroke="#ad925f" stroke-opacity=".54" stroke-width="1.05" stroke-linecap="round" d="M15 10C15 26 29 26 29 10S43 -6 43 10 57 26 57 10 71 -6 71 10 85 26 85 10" />
          <path class="lace-net" fill="none" stroke="#ad925f" stroke-opacity=".38" stroke-width=".8" stroke-linecap="round" d="M28 27C48 18 66 19 80 29S111 39 127 29M28 43C48 34 66 35 80 45S111 55 127 45M28 59C48 50 66 51 80 61S111 71 127 61M28 75C48 66 66 67 80 77S111 87 127 77M28 27C37 43 37 59 28 75M48 22C57 38 57 54 48 70M68 24C77 40 77 56 68 72M88 34C97 50 97 66 88 82M108 37C117 53 117 69 108 85" />
          <path class="lace-vine" fill="none" stroke="#ad925f" stroke-opacity=".66" stroke-width="1.15" stroke-linecap="round" d="M16 101C43 77 65 89 82 105S119 123 151 101M23 119C51 97 68 106 86 123S121 141 150 120" />
          <circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="30" cy="91" r="2.2" /><circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="49" cy="84" r="2.2" />
          <circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="68" cy="91" r="2.2" /><circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="90" cy="105" r="2.2" />
          <circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="115" cy="111" r="2.2" /><circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="139" cy="103" r="2.2" />
          <circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="44" cy="111" r="2" /><circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="69" cy="114" r="2" />
          <circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="99" cy="129" r="2" /><circle class="lace-pearl" fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".65" stroke-width=".7" cx="128" cy="130" r="2" />
        </symbol>
        <symbol id="bestie-edge-flower" viewBox="0 0 90 220">
          <path class="flower-stem" fill="none" stroke="#ad925f" stroke-opacity=".72" stroke-width="1.5" stroke-linecap="round" d="M45 216C27 183 60 158 43 128S63 80 44 50" />
          <path class="flower-leaf" fill="#d9c8ff" fill-opacity=".48" stroke="#ad925f" stroke-opacity=".58" stroke-width="1" stroke-linejoin="round" d="M42 177C19 175 14 158 17 150 32 151 43 160 42 177ZM51 145C72 144 78 128 74 120 60 122 49 131 51 145ZM40 108C20 105 16 91 20 83 33 85 42 95 40 108Z" />
          <g class="flower-bloom">
            <ellipse fill="#d9c8ff" fill-opacity=".68" stroke="#ad925f" stroke-opacity=".64" stroke-width=".8" cx="44" cy="39" rx="5.5" ry="11" />
            <ellipse fill="#d9c8ff" fill-opacity=".68" stroke="#ad925f" stroke-opacity=".64" stroke-width=".8" cx="44" cy="39" rx="5.5" ry="11" transform="rotate(60 44 39)" />
            <ellipse fill="#d9c8ff" fill-opacity=".68" stroke="#ad925f" stroke-opacity=".64" stroke-width=".8" cx="44" cy="39" rx="5.5" ry="11" transform="rotate(120 44 39)" />
            <circle fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".75" stroke-width=".9" cx="44" cy="39" r="4" />
          </g>
          <g class="flower-bloom small-bloom">
            <ellipse fill="#fbf7ea" fill-opacity=".78" stroke="#ad925f" stroke-opacity=".62" stroke-width=".8" cx="42" cy="126" rx="4" ry="8" />
            <ellipse fill="#fbf7ea" fill-opacity=".78" stroke="#ad925f" stroke-opacity=".62" stroke-width=".8" cx="42" cy="126" rx="4" ry="8" transform="rotate(60 42 126)" />
            <ellipse fill="#fbf7ea" fill-opacity=".78" stroke="#ad925f" stroke-opacity=".62" stroke-width=".8" cx="42" cy="126" rx="4" ry="8" transform="rotate(120 42 126)" />
            <circle fill="#fbf7ea" stroke="#ad925f" stroke-opacity=".75" stroke-width=".9" cx="42" cy="126" r="3" />
          </g>
        </symbol>
      </svg>
      <svg class="edge-lace lace-top-left" viewBox="0 0 180 180"><use href="#bestie-lace-corner" /></svg>
      <svg class="edge-lace lace-top-right" viewBox="0 0 180 180"><use href="#bestie-lace-corner" /></svg>
      <svg class="edge-lace lace-bottom-left" viewBox="0 0 180 180"><use href="#bestie-lace-corner" /></svg>
      <svg class="edge-lace lace-bottom-right" viewBox="0 0 180 180"><use href="#bestie-lace-corner" /></svg>
      <svg class="edge-flower flower-left" viewBox="0 0 90 220"><use href="#bestie-edge-flower" /></svg>
      <svg class="edge-flower flower-right" viewBox="0 0 90 220"><use href="#bestie-edge-flower" /></svg>
    </div>
    <header class="topbar"><span class="brand-mark" aria-hidden="true">B</span><span>${safeText(CONFIG.labels.brand)}</span><span class="tiny-sparkle" aria-hidden="true">✦</span></header>
    ${progress}
    <section class="screen" aria-label="${safeText(CONFIG.question.screenNames[currentScreen])}">${content}</section>
  </div>`;
  requestAnimationFrame(() => app.querySelector(".screen")?.classList.add("is-visible"));
  wireActions();
}

function navButtons({ back = true, next = true } = {}) {
  return `<nav class="screen-actions" aria-label="${safeText(CONFIG.labels.screenNavigation)}">
    ${back ? `<button class="button button-quiet" data-action="back" type="button">${safeText(CONFIG.labels.previous)}</button>` : ""}
    ${next ? `<button class="button button-primary" data-action="next" type="button">${safeText(CONFIG.labels.next)}<span aria-hidden="true"> →</span></button>` : ""}
  </nav>`;
}

function renderQuestion() {
  const response = noCount ? CONFIG.question.noResponses[Math.min(noCount - 1, CONFIG.question.noResponses.length - 1)] : CONFIG.question.title;
  const mascotMood = noCount === 0 ? "shy" : "grumpy";
  const mascotPath = CONFIG.media.mascots[mascotMood];
  shell(`<div class="question-layout">
    <div class="eyebrow"><span class="eyebrow-dot"></span>${safeText(CONFIG.labels.questionEyebrow)} ${safeText(CONFIG.names.recipient)}</div>
    <h1 class="display-title" id="question-title">${safeText(response)}</h1>
    <p class="lede">${safeText(CONFIG.question.subtitle)}</p>
    <div class="mascot-wrap"><span class="orbit orbit-a" aria-hidden="true">✦</span><span class="orbit orbit-b" aria-hidden="true">♡</span>
      <img class="mascot mascot-${mascotMood}" src="${mascotPath}" alt="${safeText(CONFIG.question.mascotAlt)}" />
        <span class="blink-lid blink-left" aria-hidden="true"></span><span class="blink-lid blink-right" aria-hidden="true"></span>
      <span class="mascot-caption">${safeText(CONFIG.labels.brand)}</span>
    </div>
    <div class="answer-row">
      <button class="button button-primary yes-button ${noCount >= 5 ? "yes-max" : ""}" style="--yes-scale:${yesScale}" data-action="yes" aria-label="${safeText(CONFIG.question.buttonYesAria)}" type="button">${safeText(CONFIG.question.yes)}<span aria-hidden="true"> ✦</span></button>
      ${noCount < 5 ? `<button class="button button-no" style="--no-scale:${Math.max(1 - noCount * .14, .4)}" data-action="no" aria-label="${safeText(CONFIG.question.buttonNoAria)}" type="button">${safeText(CONFIG.question.no)}</button>` : ""}
    </div>
    <p class="micro-note" aria-live="polite">${safeText(noCount >= 5 ? CONFIG.question.lastHint : noCount ? CONFIG.question.yesHint : CONFIG.question.noHint)}</p>
  </div>`, { showProgress: false });
}

function renderMemories() {
  shell(`<div class="section-heading"><span class="eyebrow">${safeText(CONFIG.labels.memoriesEyebrow)}</span><h1 class="display-title">${safeText(CONFIG.memories.title)}</h1><p class="lede">${safeText(CONFIG.memories.subtitle)}</p></div>
    <div class="memory-gallery">${CONFIG.memories.captions.map((caption, index) => `<button class="photo-strip photo-strip-${index + 1}" data-action="enlarge" data-index="${index}" type="button" aria-label="${safeText(CONFIG.labels.enlargeMemory)}: ${safeText(caption)}">
      <img src="${CONFIG.media.photos[index]}" alt="${safeText(CONFIG.memories.photoAlt)} ${index + 1}" /><span class="photo-caption">${safeText(caption)}</span><span class="photo-hint">${safeText(CONFIG.memories.photoHint)}</span>
    </button>`).join("")}</div>${navButtons({ back: true, next: true })}`);
}

function renderSong() {
  shell(`<div class="song-layout"><span class="eyebrow">${safeText(CONFIG.labels.songEyebrow)}</span><h1 class="display-title">${safeText(CONFIG.song.title)}</h1><p class="lede">${safeText(CONFIG.song.subtitle)}</p>
    <div class="player-card">
      <div class="cd-stage"><div class="cd" id="cd"><span class="cd-label">${safeText(CONFIG.song.discLabel)}<br><small>${safeText(CONFIG.song.discSubLabel)}</small></span></div><span class="cd-shine"></span></div>
      <div class="track-info"><span class="track-kicker">${safeText(CONFIG.song.trackKicker)}</span><h2>${safeText(CONFIG.song.name)}</h2><p>${safeText(CONFIG.song.artist)}</p></div>
      <div class="audio-controls"><button class="play-button" data-action="play" aria-label="${safeText(CONFIG.song.play)}" type="button"><span class="play-icon" aria-hidden="true">▶</span></button>
        <div class="track-progress"><input id="seek" type="range" min="0" max="100" value="0" aria-label="${safeText(CONFIG.song.progress)}" /><div class="time-row"><span id="elapsed">${safeText(CONFIG.song.elapsed)}</span><span id="duration">${safeText(CONFIG.song.duration)}</span></div></div>
      </div><p class="audio-message" id="audio-message">${safeText(CONFIG.song.missing)}</p>
    </div>${navButtons({ back: true, next: true })}</div>`);
  initAudio();
}

function renderGift() {
  shell(`<div class="section-heading gift-heading"><span class="eyebrow">${safeText(CONFIG.labels.giftEyebrow)}</span><h1 class="display-title">${safeText(CONFIG.gift.title)}</h1><p class="lede">${safeText(CONFIG.gift.subtitle)}</p></div>
    <div class="gift-content">
      <section class="gift-block gift-reveal-block">
        <div class="section-heading compact-heading"><span class="eyebrow">${safeText(CONFIG.labels.boxEyebrow)}</span><h2>${safeText(CONFIG.gift.boxesTitle)}</h2></div>
        <div class="gift-box-grid">${CONFIG.gift.giftBoxes.map((box, index) => {
          const opened = openedGifts.has(index);
          return `<article class="gift-box-card"><div class="gift-stage ${opened ? "opened" : ""}" data-gift-index="${index}">
            <button type="button" class="gift-box" data-action="open-gift" data-index="${index}" aria-label="${safeText(opened ? CONFIG.labels.openedBox : CONFIG.gift.openBox)}" ${opened ? "disabled" : ""}>
              <span class="gift-lid"></span><span class="gift-body"></span><span class="gift-ribbon"></span><span class="gift-bow"></span>
              <span class="gift-star star-a" aria-hidden="true">✦</span><span class="gift-star star-b" aria-hidden="true">✧</span>
            </button><img class="gift-kitten" src="${CONFIG.media.mascots.happy}" alt="${safeText(CONFIG.gift.giftKittenAlt)}" ${opened ? "" : "hidden"} />
            <p class="gift-message">${safeText(opened ? box.reveal : box.title)}</p>
          </div></article>`;
        }).join("")}</div>
      </section>
      <section class="gift-block"><div class="section-heading compact-heading"><span class="eyebrow">${safeText(CONFIG.labels.scratchEyebrow)}</span><h2>${safeText(CONFIG.gift.scratchTitle)}</h2><p class="lede">${safeText(CONFIG.gift.scratchSubtitle)}</p></div>
        <div class="scratch-wrap"><div class="scratch-card" id="scratch-card"><p class="scratch-reveal">${safeText(CONFIG.gift.scratchMessage)}</p><canvas id="scratch-canvas" aria-label="${safeText(CONFIG.gift.scratchPrompt)}"></canvas><span class="scratch-prompt">${safeText(CONFIG.gift.scratchPrompt)}</span></div></div>
      </section>
      <section class="gift-block"><div class="section-heading compact-heading"><span class="eyebrow">${safeText(CONFIG.labels.couponsEyebrow)}</span><h2>${safeText(CONFIG.gift.couponsTitle)}</h2><p class="lede">${safeText(CONFIG.gift.couponsSubtitle)}</p></div>
        <div class="coupon-stack">${CONFIG.gift.coupons.map((coupon, index) => `<article class="coupon ${redeemed.has(index) ? "is-redeemed" : ""}"><div class="coupon-stamp">${safeText(CONFIG.labels.passLabel).replace(/\n/g, "<br>")}</div><div class="coupon-copy"><span>${safeText(CONFIG.labels.couponNumber)} 0${index + 1}</span><h3>${safeText(coupon.title)}</h3><p>${safeText(coupon.detail)}</p></div><button class="redeem-button" data-action="redeem" data-index="${index}" type="button" ${redeemed.has(index) ? "disabled" : ""}>${safeText(redeemed.has(index) ? CONFIG.gift.couponUsed : CONFIG.gift.couponButton)}</button></article>`).join("")}</div>
      </section>
      <section class="gift-block"><div class="section-heading compact-heading"><span class="eyebrow">${safeText(CONFIG.labels.lettersEyebrow)}</span><h2>${safeText(CONFIG.gift.lettersTitle)}</h2><p class="lede">${safeText(CONFIG.gift.lettersSubtitle)}</p></div>
        <div class="letter-list">${CONFIG.gift.letters.map((letter, index) => `<button class="letter-envelope" data-action="letter" data-index="${index}" type="button"><span class="envelope-icon" aria-hidden="true"><span></span></span><span><small>${safeText(CONFIG.gift.letterEyebrow)}</small><strong>${safeText(letter.prompt)}</strong></span><span class="letter-arrow" aria-hidden="true">↗</span></button>`).join("")}</div>
      </section>
      <section class="gift-block certificate-section"><div class="certificate-wrap"><span class="eyebrow">${safeText(CONFIG.labels.certificateEyebrow)}</span><h2 class="certificate-heading">${safeText(CONFIG.gift.certificateTitle)}</h2>
        <article class="certificate"><span class="certificate-corner corner-tl" aria-hidden="true">✦</span><span class="certificate-corner corner-br" aria-hidden="true">✦</span><div class="certificate-inner">
          <div class="certificate-stars" aria-hidden="true">✧ &nbsp; ✦ &nbsp; ✧</div><p>${safeText(CONFIG.gift.certificateSubtitle)}</p><h3>${safeText(CONFIG.names.recipient)}</h3><div class="certificate-rule"><span>${safeText(CONFIG.labels.decorativeHeart)}</span></div>
          <p class="certificate-body">${safeText(CONFIG.gift.certificateMessage)}</p><div class="certificate-bottom"><span class="signature">${safeText(CONFIG.names.sender)}</span><span class="seal">${safeText(CONFIG.gift.certificateSeal).replace(/\n/g, "<br>")}</span></div>
        </div></article><p class="certificate-note">${safeText(CONFIG.gift.certificateFooter)}</p></div>
      </section>
      <section class="gift-block final-letter-section">
        <div class="section-heading compact-heading"><span class="eyebrow">${safeText(CONFIG.gift.finalLetter.eyebrow)}</span><h2>${safeText(CONFIG.gift.finalLetter.title)}</h2></div>
        <button class="button button-primary final-letter-button" data-action="final-letter" type="button">${safeText(CONFIG.gift.finalLetter.button)}<span aria-hidden="true"> ♥</span></button>
      </section>
    </div>
    ${navButtons({ back: true, next: false })}`);
  initScratch();
}

function render() {
  [renderQuestion, renderMemories, renderSong, renderGift][currentScreen]();
}

function moveTo(index) {
  if (index < 0 || index >= SCREEN_COUNT) return;
  if (currentScreen === 2 && index !== 2 && audio) audio.pause();
  app.querySelector(".screen")?.classList.remove("is-visible");
  window.setTimeout(() => {
    currentScreen = index;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 150);
}

function vibrateMascot() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const mascot = app.querySelector(".mascot");
  if (!mascot) return false;
  window.clearTimeout(mascotVibrationTimer);
  mascot.classList.remove("is-vibrating");
  void mascot.offsetWidth;
  mascot.classList.add("is-vibrating");
  mascotVibrationTimer = window.setTimeout(() => mascot.classList.remove("is-vibrating"), 420);
  return true;
}

function animateAnswerButton(button) {
  button.classList.remove("is-clicking");
  void button.offsetWidth;
  button.classList.add("is-clicking");
  window.setTimeout(() => button.classList.remove("is-clicking"), 390);
}

function emitButtonParticles(button) {
  const rect = button.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const marks = ["♥", "✦", "♡", "✧", "♥", "✦", "♡", "✧"];

  marks.forEach((mark, index) => {
    const angle = (Math.PI * 2 * index) / marks.length - Math.PI / 2;
    const distance = index % 2 ? 40 : 58;
    const particle = document.createElement("span");
    particle.className = `button-particle ${index % 2 ? "particle-heart" : "particle-star"}`;
    particle.textContent = mark;
    particle.setAttribute("aria-hidden", "true");
    particle.style.left = `${centerX}px`;
    particle.style.top = `${centerY}px`;
    particle.style.setProperty("--particle-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--particle-y", `${Math.sin(angle) * distance}px`);
    particle.style.animationDelay = `${(index % 4) * 24}ms`;
    document.body.append(particle);
    window.setTimeout(() => particle.remove(), 1050);
  });
}

function triggerAnswerFeedback(button) {
  animateAnswerButton(button);
  emitButtonParticles(button);
  return vibrateMascot() ? 390 : 0;
}

function wireActions() {
  app.querySelectorAll("[data-action]").forEach((button) => button.addEventListener("click", () => {
    const { action, index } = button.dataset;
    if (action === "yes") {
      const feedbackDelay = triggerAnswerFeedback(button);
      button.disabled = true;
      window.setTimeout(() => showConfetti(() => moveTo(1)), feedbackDelay);
    }
    if (action === "no") {
      const feedbackDelay = triggerAnswerFeedback(button);
      noCount += 1;
      yesScale += .4;
      app.querySelectorAll(".answer-row button").forEach((answerButton) => {
        answerButton.disabled = true;
      });
      window.setTimeout(() => renderQuestion(), feedbackDelay);
    }
    if (action === "next") moveTo(currentScreen + 1);
    if (action === "back") moveTo(currentScreen - 1);
    if (action === "open-gift") {
      const giftIndex = Number(index);
      const gift = CONFIG.gift.giftBoxes[giftIndex];
      const stage = button.closest(".gift-stage");
      if (!gift || !stage || openedGifts.has(giftIndex)) return;
      openedGifts.add(giftIndex);
      stage.classList.add("opened");
      button.disabled = true;
      button.setAttribute("aria-label", CONFIG.labels.openedBox);
      stage.querySelector(".gift-kitten").hidden = false;
      stage.querySelector(".gift-message").textContent = gift.reveal;
    }
    if (action === "redeem") { redeemed.add(Number(index)); renderGift(); }
    if (action === "letter") openLetter(Number(index));
    if (action === "enlarge") enlargePhoto(Number(index));
    if (action === "play") toggleAudio();
    if (action === "final-letter") openFinalLetter();
  }));
}

function showConfetti(onDone) {
  const overlay = document.createElement("div");
  overlay.className = "confetti-overlay";
  overlay.setAttribute("aria-label", CONFIG.question.transitionText);
  overlay.innerHTML = `<div class="confetti-message"><img class="celebration-kitten" src="${CONFIG.media.mascots.happy}" alt="${safeText(CONFIG.labels.yesCelebrationAlt)}" /><span class="eyebrow">${safeText(CONFIG.question.transitionText)}</span><h2>${safeText(CONFIG.question.transitionText)}</h2><p>${safeText(CONFIG.question.transitionSubtitle)}</p><div class="heart-burst" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<span style="--heart:${i};--x:${8 + i * 10}%">♥</span>`).join("")}</div></div>${Array.from({ length: 46 }, (_, i) => `<i style="--i:${i};--x:${Math.random() * 100}%;--h:${Math.random() * 360}deg"></i>`).join("")}`;
  document.body.append(overlay);
  window.setTimeout(() => { overlay.remove(); onDone(); }, 1700);
}

function openModal(content, label) {
  const dialog = document.createElement("dialog");
  dialog.className = "gift-dialog";
  dialog.setAttribute("aria-label", label);
  dialog.innerHTML = `<button class="modal-close" type="button" aria-label="${safeText(CONFIG.labels.close)}">×</button>${content}`;
  document.body.append(dialog);
  dialog.showModal();
  dialog.querySelector(".modal-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => dialog.remove());
}

function openLetter(index) {
  const letter = CONFIG.gift.letters[index];
  openModal(`<span class="eyebrow">${safeText(CONFIG.gift.letterEyebrow)} ${safeText(CONFIG.names.sender)}</span><h2>${safeText(letter.prompt)}</h2><p class="letter-body">${safeText(letter.body)}</p><div class="letter-signoff">${safeText(CONFIG.labels.letterSignoff)}<br><strong>${safeText(CONFIG.names.sender)}</strong></div>`, letter.prompt);
}

function openFinalLetter() {
  const letter = CONFIG.gift.finalLetter;
  openModal(`<span class="eyebrow">${safeText(letter.eyebrow)}</span><h2>${safeText(letter.title)}</h2><p class="letter-body">${safeText(letter.body)}</p><div class="letter-signoff">${safeText(CONFIG.gift.finalLetterSignoff)}<br><strong>${safeText(CONFIG.names.sender)}</strong></div>`, letter.title);
}

function enlargePhoto(index) {
  const caption = CONFIG.memories.captions[index];
  openModal(`<img class="large-photo" src="${CONFIG.media.photos[index]}" alt="${safeText(CONFIG.memories.modalAlt)} ${index + 1}" /><p class="large-caption">${safeText(caption)}</p>`, caption);
}

function initAudio() {
  if (audio) audio.pause();
  audio = new Audio(CONFIG.media.song);
  const message = document.querySelector("#audio-message");
  const playButton = document.querySelector('[data-action="play"]');
  const seek = document.querySelector("#seek");
  audio.addEventListener("error", () => {
    if (message) message.textContent = CONFIG.song.error;
    if (playButton) playButton.disabled = true;
  });
  audio.addEventListener("loadedmetadata", () => {
    const duration = document.querySelector("#duration");
    if (duration) duration.textContent = formatTime(audio.duration);
    if (message) message.textContent = "";
  });
  audio.addEventListener("timeupdate", () => {
    const elapsed = document.querySelector("#elapsed");
    if (seek) seek.value = audio.duration ? String((audio.currentTime / audio.duration) * 100) : "0";
    if (elapsed) elapsed.textContent = formatTime(audio.currentTime);
  });
  audio.addEventListener("ended", () => {
    if (playButton) {
      playButton.innerHTML = '<span class="play-icon" aria-hidden="true">▶</span>';
      playButton.setAttribute("aria-label", CONFIG.song.play);
    }
    document.querySelector("#cd")?.classList.remove("is-spinning");
  });
  seek.addEventListener("input", () => { if (audio.duration) audio.currentTime = (Number(seek.value) / 100) * audio.duration; });
}

async function toggleAudio() {
  const button = document.querySelector('[data-action="play"]');
  const cd = document.querySelector("#cd");
  const message = document.querySelector("#audio-message");
  if (!audio || audio.error) { message.textContent = CONFIG.song.error; return; }
  if (audio.paused) {
    try {
      await audio.play();
      button.innerHTML = '<span class="pause-icon" aria-hidden="true">Ⅱ</span>';
      button.setAttribute("aria-label", CONFIG.song.pause);
      cd.classList.add("is-spinning");
      message.textContent = "";
    } catch { message.textContent = CONFIG.song.error; }
  } else {
    audio.pause();
    button.innerHTML = '<span class="play-icon" aria-hidden="true">▶</span>';
    button.setAttribute("aria-label", CONFIG.song.play);
    cd.classList.remove("is-spinning");
  }
}

function initScratch() {
  const canvas = document.querySelector("#scratch-canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const card = document.querySelector("#scratch-card");
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = card.clientWidth * dpr;
  canvas.height = card.clientHeight * dpr;
  ctx.scale(dpr, dpr);
  if (scratchRevealed) {
    ctx.clearRect(0, 0, card.clientWidth, card.clientHeight);
    card.classList.add("is-revealed");
    return;
  }
  const gradient = ctx.createLinearGradient(0, 0, card.clientWidth, card.clientHeight);
  gradient.addColorStop(0, "#cfe8ff"); gradient.addColorStop(.5, "#d9c8ff"); gradient.addColorStop(1, "#ffc2e0");
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, card.clientWidth, card.clientHeight);
  ctx.fillStyle = "rgba(255,255,255,.55)";
  for (let i = 0; i < 46; i++) { ctx.beginPath(); ctx.arc(Math.random() * card.clientWidth, Math.random() * card.clientHeight, Math.random() * 2 + 1, 0, Math.PI * 2); ctx.fill(); }
  ctx.globalCompositeOperation = "destination-out";
  let scratching = false;
  const scratch = (event) => {
    if (!scratching) return;
    const rect = canvas.getBoundingClientRect();
    const point = event;
    ctx.beginPath(); ctx.arc(point.clientX - rect.left, point.clientY - rect.top, 20, 0, Math.PI * 2); ctx.fill();
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] === 0) clear++;
    if (clear / (pixels.length / 4) > .42) {
      scratchRevealed = true;
      card.classList.add("is-revealed");
    }
  };
  canvas.addEventListener("pointerdown", (event) => { scratching = true; canvas.setPointerCapture(event.pointerId); scratch(event); });
  canvas.addEventListener("pointermove", scratch);
  canvas.addEventListener("pointerup", () => { scratching = false; });
  canvas.addEventListener("pointercancel", () => { scratching = false; });
}

document.addEventListener("pointermove", (event) => {
  const now = performance.now();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || now - lastSparkleAt < 70) return;
  lastSparkleAt = now;
  const sparkle = document.createElement("span");
  sparkle.className = "cursor-sparkle";
  sparkle.textContent = CONFIG.labels.cursorSparkles[Math.random() > .5 ? 0 : 1];
  sparkle.style.left = `${event.clientX}px`; sparkle.style.top = `${event.clientY}px`;
  document.body.append(sparkle);
  window.setTimeout(() => sparkle.remove(), 650);
});

render();
