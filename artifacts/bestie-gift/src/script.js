const CONFIG = {
  names: { recipient: "Bestie" },
  media: {
    mascots: {
      happy: "/assets/kitten-smiling.png",
      shy: "/assets/kitten-shy.png",
      grumpy: "/assets/kitten-grumpy.png",
    },
    song: "/assets/ramy-sabry-kelma.m4a",
    birthdayVideo: "/assets/birthday-video.mp4",
    finalMessageVideo: "/assets/final-video-message.mp4",
    giftVideos: {
      forgiveness: "/assets/gift-forgiveness.mp4",
      massage: "/assets/gift-massage.mp4",
      beauty: "/assets/gift-beauty.mp4",
    },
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
    noButtonNote: "u not allowed to say no ♡",
    transitionText: "I knew it! 🎉",
    transitionSubtitle: "Okay, let's make this official...",
    buttonYesAria: "Yes, we are best friends",
    buttonNoAria: "No",
    screenNames: ["Question", "Birthday celebration", "Song", "Gift"],
  },
  memories: {
    birthdayTitle: "HAPPY BIRTHDAY!",
    birthdaySubtitle: "Today is all about you!",
    videoAlt: "Birthday celebration video",
    videoHint: "Your birthday surprise is playing with sound.",
    videoTapHint: "Tap play to start your birthday surprise with sound.",
    videoErrorHint: "This birthday video could not be loaded.",
  },
  song: {
    title: "A song that reminds me of us",
    subtitle: "Press play and pretend we're in a movie montage.",
    name: "Kelma (كلمة)",
    artist: "Ramy Sabry",
    startAt: 41,
    trackKicker: "A PERSONAL SOUNDTRACK",
    discLabel: "BFF",
    discSubLabel: "mix",
    missing: "Starting the song at 0:41…",
    error: "This song could not be played. Please try again.",
    autoplayBlocked: "Tap play to start the song at 0:41.",
    play: "Play song",
    pause: "Pause song",
    replay: "Replay song",
    replayText: "Replay",
    loading: "Getting the song ready from 0:41…",
    videoPauseMessage: "Music will resume when the video stops.",
    globalPlay: "Play background music",
    globalPause: "Pause background music",
    progress: "Song progress",
    elapsed: "0:41",
    duration: "--:--",
  },
  gift: {
    title: "A little gift for you 🎁",
    subtitle: "All the little ways I wanted to say: you're my person.",
    boxesTitle: "Three little gifts",
    openBox: "Open this gift",
    giftKittenAlt: "The smiling kitten knight peeking out of a gift",
    giftBoxes: [
      {
        title: "Forgiveness Package",
        caption: "I forgive you for hitting me. No hard feelings... I'm totally over it. 😭",
        video: "forgiveness",
      },
      {
        title: "Friendship Benefits",
        caption: "Where else are you gonna find someone who gives you a free massage right next to you? Lifetime friendship benefits! 💅😂",
        video: "massage",
      },
      {
        title: "Beauty Salon",
        caption: "Where else will you find someone willing to do your brows and pamper your face for free? You're welcome! 😂💗",
        video: "beauty",
      },
    ],
    scratchTitle: "Words you always say",
    scratchSubtitle: "Rub the card to uncover your message.",
    scratchMessage: "dont talk to me",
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
    restart: "Read it again",
    finalVideo: {
      title: "One Last Thing...",
      eyebrow: "Just between us",
      videoAlt: "A personal video message",
      playButton: "Play my video message",
      playHint: "Press play for one last little message.",
      playingHint: "Your message is playing.",
      blockedHint: "Tap the play button to start your message.",
      errorHint: "This video message could not be loaded.",
      revealMessage: "You deserve all the happiness in the world.",
      kittenAlt: "The smiling kitten knight sharing a heartfelt message",
    },
    surprisePopup: {
      close: "Close video surprise",
      videoAlt: "A funny best-friend video surprise",
    },
  },
  labels: {
    brand: "for my favorite person",
    progress: "A little gift, screen",
    next: "Next little surprise",
    previous: "Back",
    questionEyebrow: "a tiny question for",
    birthdayEyebrow: "a little birthday celebration",
    songEyebrow: "side A: us",
    giftEyebrow: "wrapped up in a little love",
    giftSectionEyebrow: "wrapped up in a little love",
    boxEyebrow: "wrapped up in a little love",
    scratchEyebrow: "secret message inside",
    couponsEyebrow: "good for one very good day",
    couponNumber: "COUPON NO.",
    passLabel: "BFF\nPASS",
    albumLabel: "OUR PHOTO STRIP",
    cursorSparkles: ["✦", "·"],
    screenNavigation: "Screen navigation",
    openedBox: "Gift opened",
    replayBox: "Replay gift surprise",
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
let expandedCouponIndex = null;
let audio;
let audioStartApplied = false;
let songHasPlayed = false;
const playingVideos = new Set();
let resumeMusicAfterVideo = false;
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
  app.innerHTML = `<div class="scene" data-screen="${currentScreen}">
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
        <symbol id="bestie-side-cat" viewBox="0 0 40 32">
          <path class="cat-outline" d="M7 11 5 3l9 5c4-2 8-2 12 0l9-5-2 8c2 3 3 6 3 9 0 6-6 10-15 10S6 26 6 20c0-3 0-6 1-9Z" />
          <circle class="cat-eye" cx="14" cy="17" r="1.2" /><circle class="cat-eye" cx="26" cy="17" r="1.2" />
          <path class="cat-detail" d="m18.5 20 1.5 1 1.5-1M20 21v2m0 0c-1.5 1.6-3 1.6-4.5 0m4.5 0c1.5 1.6 3 1.6 4.5 0M10 20l5 1m-5 2 5-.3m15-2.7-5 1m5 2-5-.3" />
        </symbol>
      </svg>
      <svg class="edge-lace lace-top-left" viewBox="0 0 180 180"><use href="#bestie-lace-corner" /></svg>
      <svg class="edge-lace lace-top-right" viewBox="0 0 180 180"><use href="#bestie-lace-corner" /></svg>
      <svg class="edge-lace lace-bottom-left" viewBox="0 0 180 180"><use href="#bestie-lace-corner" /></svg>
      <svg class="edge-lace lace-bottom-right" viewBox="0 0 180 180"><use href="#bestie-lace-corner" /></svg>
      <svg class="edge-flower flower-left" viewBox="0 0 90 220"><use href="#bestie-edge-flower" /></svg>
      <svg class="edge-flower flower-right" viewBox="0 0 90 220"><use href="#bestie-edge-flower" /></svg>
      <svg class="side-cat side-cat-left-a" viewBox="0 0 40 32"><use href="#bestie-side-cat" /></svg>
      <span class="side-star side-star-left-a" aria-hidden="true">✦</span>
      <svg class="side-cat side-cat-left-b" viewBox="0 0 40 32"><use href="#bestie-side-cat" /></svg>
      <span class="side-star side-star-left-b" aria-hidden="true">✧</span>
      <span class="side-star side-star-right-a" aria-hidden="true">✧</span>
      <svg class="side-cat side-cat-right-a" viewBox="0 0 40 32"><use href="#bestie-side-cat" /></svg>
      <span class="side-star side-star-right-b" aria-hidden="true">✦</span>
      <svg class="side-cat side-cat-right-b" viewBox="0 0 40 32"><use href="#bestie-side-cat" /></svg>
    </div>
    <header class="topbar"><span class="brand-mark" aria-hidden="true">B</span><span>${safeText(CONFIG.labels.brand)}</span><span class="tiny-sparkle" aria-hidden="true">✦</span></header>
    ${progress}
    <section class="screen" aria-label="${safeText(CONFIG.question.screenNames[currentScreen])}">${content}</section>
  </div>
  <button class="global-music-toggle" data-action="music-toggle" type="button" aria-label="${safeText(CONFIG.song.globalPlay)}" title="${safeText(CONFIG.song.globalPlay)}" aria-pressed="false">
    <span class="vinyl-record" aria-hidden="true"><span class="vinyl-note">♫</span></span>
    <span class="vinyl-caption" data-music-caption>TAP TO PLAY</span>
  </button>`;
  requestAnimationFrame(() => app.querySelector(".screen")?.classList.add("is-visible"));
  wireActions();
  updateAudioControls(Boolean(audio && !audio.paused));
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
      ${noCount < 5 ? `<span class="no-button-wrap"><span class="no-button-note">${safeText(CONFIG.question.noButtonNote)}</span><button class="button button-no" style="--no-scale:${Math.max(1 - noCount * .14, .4)}" data-action="no" aria-label="${safeText(CONFIG.question.buttonNoAria)}" type="button">${safeText(CONFIG.question.no)}</button></span>` : ""}
    </div>
    <p class="micro-note" aria-live="polite">${safeText(noCount >= 5 ? CONFIG.question.lastHint : noCount ? CONFIG.question.yesHint : CONFIG.question.noHint)}</p>
  </div>`, { showProgress: false });
}

function renderMemories() {
  shell(`<div class="birthday-page">
    <div class="birthday-fx" aria-hidden="true">
      <span class="birthday-float" style="--x:5%;--y:16%;--wait:-1.2s">♡</span>
      <span class="birthday-float" style="--x:93%;--y:22%;--wait:-2.8s">✦</span>
      <span class="birthday-float" style="--x:3%;--y:61%;--wait:-.7s">✧</span>
      <span class="birthday-float" style="--x:96%;--y:69%;--wait:-3.4s">♥</span>
      <i style="--x:8%;--wait:-1s"></i><i style="--x:91%;--wait:-2.4s"></i>
      <i style="--x:14%;--wait:-4.1s"></i><i style="--x:86%;--wait:-3.2s"></i>
      <i style="--x:2%;--wait:-.3s"></i><i style="--x:98%;--wait:-5s"></i>
    </div>
    <div class="birthday-content">
      <header class="birthday-heading">
        <span class="eyebrow">${safeText(CONFIG.labels.birthdayEyebrow)}</span>
        <h1 class="birthday-title">${safeText(CONFIG.memories.birthdayTitle)}</h1>
        <p class="birthday-subtitle">${safeText(CONFIG.memories.birthdaySubtitle)}</p>
      </header>
      <div class="birthday-video-frame">
        <video class="birthday-video" id="birthday-video" autoplay playsinline controls preload="auto" aria-label="${safeText(CONFIG.memories.videoAlt)}">
          <source src="${CONFIG.media.birthdayVideo}" type="video/mp4" />
        </video>
      </div>
      <p class="video-playback-hint" aria-live="polite">${safeText(CONFIG.memories.videoHint)}</p>
      ${navButtons({ back: true, next: true })}
    </div>
  </div>`);
  initBirthdayVideo();
}

function initBirthdayVideo() {
  const video = app.querySelector("#birthday-video");
  const hint = app.querySelector(".video-playback-hint");
  if (!video) return;
  bindVideoAudioSync(video);
  video.muted = false;
  video.volume = 1;
  video.addEventListener("error", () => {
    if (hint) hint.textContent = CONFIG.memories.videoErrorHint;
  });
  video.play().catch(() => {
    if (hint) hint.textContent = CONFIG.memories.videoTapHint;
  });
}

function renderSong() {
  shell(`<div class="song-layout"><span class="eyebrow">${safeText(CONFIG.labels.songEyebrow)}</span><h1 class="display-title">${safeText(CONFIG.song.title)}</h1><p class="lede">${safeText(CONFIG.song.subtitle)}</p>
    <div class="player-card">
      <div class="cd-stage"><div class="cd" id="cd"><span class="cd-label">${safeText(CONFIG.song.discLabel)}<br><small>${safeText(CONFIG.song.discSubLabel)}</small></span></div><span class="cd-shine"></span></div>
      <div class="track-info"><span class="track-kicker">${safeText(CONFIG.song.trackKicker)}</span><h2>${safeText(CONFIG.song.name)}</h2><p>${safeText(CONFIG.song.artist)}</p></div>
      <div class="audio-controls"><button class="play-button" data-action="play" aria-label="${safeText(CONFIG.song.play)}" type="button"><span class="play-icon" aria-hidden="true">▶</span></button>
        <button class="replay-button" data-action="replay" aria-label="${safeText(CONFIG.song.replay)}" title="${safeText(CONFIG.song.replay)}" type="button"><span class="replay-icon" aria-hidden="true">↺</span><span>${safeText(CONFIG.song.replayText)}</span></button>
        <div class="track-progress"><input id="seek" type="range" min="0" max="100" step="0.01" value="0" aria-label="${safeText(CONFIG.song.progress)}" /><div class="time-row"><span id="elapsed">${safeText(CONFIG.song.elapsed)}</span><span id="duration">${safeText(CONFIG.song.duration)}</span></div></div>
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
            <button type="button" class="gift-box" data-action="open-gift" data-index="${index}" aria-label="${safeText(opened ? CONFIG.labels.replayBox : CONFIG.gift.openBox)}">
              <span class="gift-lid"></span><span class="gift-body"></span><span class="gift-ribbon"></span><span class="gift-bow"></span>
              <span class="gift-star star-a" aria-hidden="true">✦</span><span class="gift-star star-b" aria-hidden="true">✧</span>
            </button><img class="gift-kitten" src="${CONFIG.media.mascots.happy}" alt="${safeText(CONFIG.gift.giftKittenAlt)}" ${opened ? "" : "hidden"} />
            <p class="gift-message">${safeText(box.title)}</p>
          </div></article>`;
        }).join("")}</div>
        <dialog class="gift-video-dialog" id="gift-video-dialog" aria-labelledby="gift-video-title">
          <div class="gift-video-card">
            <button class="gift-video-close" data-action="close-gift-video" type="button" aria-label="${safeText(CONFIG.gift.surprisePopup.close)}">×</button>
            <div class="gift-video-decor" aria-hidden="true"><span>✦</span><span>♡</span><span>✧</span><span>♥</span><span>✦</span></div>
            <span class="eyebrow gift-video-eyebrow">A bestie surprise</span>
            <h2 class="gift-video-title" id="gift-video-title"></h2>
            <p class="gift-video-caption" id="gift-video-caption"></p>
            <div class="gift-video-frame">
              <video class="gift-surprise-video" id="gift-surprise-video" playsinline controls preload="none" aria-label="${safeText(CONFIG.gift.surprisePopup.videoAlt)}"></video>
            </div>
          </div>
        </dialog>
      </section>
      <section class="gift-block"><div class="section-heading compact-heading"><span class="eyebrow">${safeText(CONFIG.labels.scratchEyebrow)}</span><h2>${safeText(CONFIG.gift.scratchTitle)}</h2><p class="lede">${safeText(CONFIG.gift.scratchSubtitle)}</p></div>
        <div class="scratch-wrap"><div class="scratch-card" id="scratch-card"><p class="scratch-reveal">${safeText(CONFIG.gift.scratchMessage)}</p><canvas id="scratch-canvas" aria-label="${safeText(CONFIG.gift.scratchPrompt)}"></canvas><span class="scratch-prompt">${safeText(CONFIG.gift.scratchPrompt)}</span></div></div>
      </section>
      <section class="gift-block"><div class="section-heading compact-heading"><span class="eyebrow">${safeText(CONFIG.labels.couponsEyebrow)}</span><h2>${safeText(CONFIG.gift.couponsTitle)}</h2><p class="lede">${safeText(CONFIG.gift.couponsSubtitle)}</p></div>
        <div class="coupon-stack">${CONFIG.gift.coupons.map((coupon, index) => {
          const isOpen = expandedCouponIndex === index;
          return `<article class="coupon ${redeemed.has(index) ? "is-redeemed" : ""} ${isOpen ? "is-open" : ""}" data-coupon-card="${index}">
            <button class="coupon-trigger" data-action="coupon-toggle" data-index="${index}" type="button" aria-expanded="${isOpen}" aria-controls="coupon-panel-${index}">
              <span class="coupon-stamp" aria-hidden="true">${safeText(CONFIG.labels.passLabel).replace(/\n/g, "<br>")}</span>
              <span class="coupon-copy"><span>${safeText(CONFIG.labels.couponNumber)} 0${index + 1}</span><strong>${safeText(coupon.title)}</strong></span>
              <span class="coupon-chevron" aria-hidden="true">⌄</span>
            </button>
            <div class="coupon-panel" id="coupon-panel-${index}" aria-hidden="${!isOpen}" ${isOpen ? "" : "inert"}>
              <div class="coupon-panel-inner"><p>${safeText(coupon.detail)}</p>
                <button class="redeem-button" data-action="redeem" data-index="${index}" type="button" ${redeemed.has(index) ? "disabled" : ""}>${safeText(redeemed.has(index) ? CONFIG.gift.couponUsed : CONFIG.gift.couponButton)}</button>
              </div>
            </div>
          </article>`;
        }).join("")}</div>
      </section>
      <section class="gift-block final-video-section">
        <div class="birthday-fx final-video-fx" aria-hidden="true">
          <span class="birthday-float" style="--x:5%;--y:18%;--wait:-1.4s">♡</span>
          <span class="birthday-float" style="--x:92%;--y:24%;--wait:-2.8s">✦</span>
          <span class="birthday-float" style="--x:8%;--y:77%;--wait:-3.1s">✧</span>
          <span class="birthday-float" style="--x:95%;--y:73%;--wait:-.6s">♥</span>
        </div>
        <div class="final-video-content">
          <div class="section-heading compact-heading"><span class="eyebrow">${safeText(CONFIG.gift.finalVideo.eyebrow)}</span><h2 class="final-video-title">${safeText(CONFIG.gift.finalVideo.title)}</h2></div>
          <div class="final-video-frame">
            <video class="final-message-video" id="final-message-video" playsinline controls preload="metadata" aria-label="${safeText(CONFIG.gift.finalVideo.videoAlt)}">
              <source src="${CONFIG.media.finalMessageVideo}" type="video/mp4" />
            </video>
            <button class="final-video-play" data-action="play-final-video" type="button" aria-label="${safeText(CONFIG.gift.finalVideo.playButton)}"><span class="final-video-play-icon" aria-hidden="true">▶</span><span>${safeText(CONFIG.gift.finalVideo.playButton)}</span></button>
          </div>
          <p class="final-video-hint" id="final-video-hint" aria-live="polite">${safeText(CONFIG.gift.finalVideo.playHint)}</p>
          <div class="final-video-reveal" id="final-video-reveal" aria-live="polite" hidden>
            <p>${safeText(CONFIG.gift.finalVideo.revealMessage)}</p>
            <img src="${CONFIG.media.mascots.happy}" alt="${safeText(CONFIG.gift.finalVideo.kittenAlt)}" />
          </div>
        </div>
      </section>
    </div>
    ${navButtons({ back: true, next: false })}`);
  initScratch();
  initFinalVideo();
  initGiftSurprise();
}

function initGiftSurprise() {
  const dialog = app.querySelector("#gift-video-dialog");
  if (!dialog) return;
  bindVideoAudioSync(app.querySelector("#gift-surprise-video"));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeGiftSurprise();
  });
  dialog.addEventListener("close", () => {
    const video = app.querySelector("#gift-surprise-video");
    if (!video) return;
    video.pause();
    releaseVideoAudioSync(video);
    video.removeAttribute("src");
    video.load();
  });
}

function initFinalVideo() {
  const video = app.querySelector("#final-message-video");
  const playButton = app.querySelector(".final-video-play");
  const hint = app.querySelector("#final-video-hint");
  const reveal = app.querySelector("#final-video-reveal");
  if (!video || !playButton || !hint || !reveal) return;

  bindVideoAudioSync(video);
  video.addEventListener("play", () => {
    playButton.hidden = true;
    reveal.hidden = true;
    reveal.classList.remove("is-revealed");
    hint.textContent = CONFIG.gift.finalVideo.playingHint;
  });
  video.addEventListener("pause", () => {
    if (video.ended) return;
    playButton.hidden = false;
    hint.textContent = CONFIG.gift.finalVideo.playHint;
  });
  video.addEventListener("ended", () => {
    playButton.hidden = true;
    reveal.hidden = false;
    requestAnimationFrame(() => reveal.classList.add("is-revealed"));
    hint.textContent = "";
  });
  video.addEventListener("error", () => {
    hint.textContent = CONFIG.gift.finalVideo.errorHint;
  });
}

function playFinalVideo() {
  const video = app.querySelector("#final-message-video");
  const hint = app.querySelector("#final-video-hint");
  if (!video) return;
  video.play().catch(() => {
    if (hint) hint.textContent = CONFIG.gift.finalVideo.blockedHint;
  });
}

function openGiftSurprise(giftIndex) {
  const gift = CONFIG.gift.giftBoxes[giftIndex];
  const dialog = app.querySelector("#gift-video-dialog");
  const video = app.querySelector("#gift-surprise-video");
  const stage = app.querySelector(`.gift-stage[data-gift-index="${giftIndex}"]`);
  if (!gift || !dialog || !video || !stage) return;

  if (!openedGifts.has(giftIndex)) {
    openedGifts.add(giftIndex);
    stage.classList.add("opened");
    stage.querySelector(".gift-kitten").hidden = false;
  }
  stage.classList.remove("gift-wiggle");
  void stage.offsetWidth;
  stage.classList.add("gift-wiggle");
  window.setTimeout(() => stage.classList.remove("gift-wiggle"), 520);

  app.querySelector("#gift-video-title").textContent = gift.title;
  app.querySelector("#gift-video-caption").textContent = gift.caption;
  video.setAttribute("aria-label", `${gift.title} video surprise`);
  video.src = CONFIG.media.giftVideos[gift.video];
  video.load();

  const card = dialog.querySelector(".gift-video-card");
  card.classList.remove("is-opening");
  void card.offsetWidth;
  card.classList.add("is-opening");
  dialog.showModal();
  emitGiftSparkles(card);
  video.play().catch(() => {
    // Native controls remain available if autoplay is blocked.
  });
}

function closeGiftSurprise() {
  const dialog = app.querySelector("#gift-video-dialog");
  const video = app.querySelector("#gift-surprise-video");
  if (video) {
    video.pause();
    releaseVideoAudioSync(video);
    video.removeAttribute("src");
    video.load();
  }
  if (dialog?.open) dialog.close();
}

function emitGiftSparkles(container) {
  const symbols = ["♥", "✦", "♡", "✧", "♥", "✦", "♡", "✧", "✦", "♥"];
  symbols.forEach((symbol, index) => {
    const particle = document.createElement("span");
    particle.className = `gift-popup-particle ${index % 2 ? "is-heart" : "is-star"}`;
    particle.textContent = symbol;
    particle.setAttribute("aria-hidden", "true");
    particle.style.setProperty("--particle-index", String(index));
    particle.style.setProperty("--particle-x", `${((index * 37) % 92) + 4}%`);
    particle.style.setProperty("--particle-y", `${((index * 23) % 78) + 6}%`);
    container.append(particle);
    window.setTimeout(() => particle.remove(), 1200);
  });
}

function render() {
  [renderQuestion, renderMemories, renderSong, renderGift][currentScreen]();
}

function moveTo(index) {
  if (index < 0 || index >= SCREEN_COUNT) return;
  if (currentScreen === 1 && index !== 1) app.querySelector("#birthday-video")?.pause();
  if (currentScreen === 3 && index !== 3) app.querySelector("#final-message-video")?.pause();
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
      openGiftSurprise(giftIndex);
    }
    if (action === "close-gift-video") closeGiftSurprise();
    if (action === "coupon-toggle") toggleCouponAccordion(Number(index));
    if (action === "redeem") { redeemed.add(Number(index)); renderGift(); }
    if (action === "play") toggleAudio();
    if (action === "music-toggle") toggleAudio();
    if (action === "replay") replayAudio();
    if (action === "play-final-video") playFinalVideo();
  }));
}

function toggleCouponAccordion(index) {
  expandedCouponIndex = expandedCouponIndex === index ? null : index;
  app.querySelectorAll("[data-coupon-card]").forEach((card) => {
    const isOpen = Number(card.dataset.couponCard) === expandedCouponIndex;
    const trigger = card.querySelector(".coupon-trigger");
    const panel = card.querySelector(".coupon-panel");
    card.classList.toggle("is-open", isOpen);
    trigger?.setAttribute("aria-expanded", String(isOpen));
    panel?.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) panel?.removeAttribute("inert");
    else panel?.setAttribute("inert", "");
  });
}

function showConfetti(onDone) {
  const overlay = document.createElement("div");
  overlay.className = "confetti-overlay";
  overlay.setAttribute("aria-label", CONFIG.question.transitionText);
  overlay.innerHTML = `<div class="confetti-message"><img class="celebration-kitten" src="${CONFIG.media.mascots.happy}" alt="${safeText(CONFIG.labels.yesCelebrationAlt)}" /><span class="eyebrow">${safeText(CONFIG.question.transitionText)}</span><h2>${safeText(CONFIG.question.transitionText)}</h2><p>${safeText(CONFIG.question.transitionSubtitle)}</p><div class="heart-burst" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<span style="--heart:${i};--x:${8 + i * 10}%">♥</span>`).join("")}</div></div>${Array.from({ length: 46 }, (_, i) => `<i style="--i:${i};--x:${Math.random() * 100}%;--h:${Math.random() * 360}deg"></i>`).join("")}`;
  document.body.append(overlay);
  window.setTimeout(() => { overlay.remove(); onDone(); }, 1700);
}

function initAudio() {
  ensureAudioPlayer();
  const message = document.querySelector("#audio-message");
  const seek = document.querySelector("#seek");
  if (Number.isFinite(audio.duration)) {
    const duration = document.querySelector("#duration");
    if (duration) duration.textContent = formatTime(audio.duration);
    syncAudioProgress();
  }
  seek.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(seek.value) / 100) * audio.duration;
    if (!songHasPlayed) audioStartApplied = true;
  });
  updateAudioControls(!audio.paused);
  if (!songHasPlayed && currentScreen === 2) attemptSongAutoplay();
}

function ensureAudioPlayer() {
  if (audio) return audio;
  audio = new Audio(CONFIG.media.song);
  audio.preload = "metadata";
  audio.addEventListener("loadedmetadata", () => {
    if (!songHasPlayed && !audioStartApplied) setAudioPosition(CONFIG.song.startAt);
    const duration = document.querySelector("#duration");
    if (duration) duration.textContent = formatTime(audio.duration);
    syncAudioProgress();
  });
  audio.addEventListener("play", () => {
    songHasPlayed = true;
    updateAudioControls(true);
  });
  audio.addEventListener("pause", () => {
    if (!audio.ended) updateAudioControls(false);
  });
  audio.addEventListener("timeupdate", syncAudioProgress);
  audio.addEventListener("ended", () => updateAudioControls(false));
  audio.addEventListener("error", () => {
    const message = document.querySelector("#audio-message");
    if (message) message.textContent = CONFIG.song.error;
    document.querySelectorAll('[data-action="play"], [data-action="replay"], [data-action="music-toggle"]')
      .forEach((button) => { button.disabled = true; });
  });
  return audio;
}

function bindVideoAudioSync(video) {
  if (!video || video.dataset.audioSyncBound === "true") return;
  video.dataset.audioSyncBound = "true";
  video.addEventListener("play", () => {
    if (!playingVideos.size) resumeMusicAfterVideo = Boolean(audio && !audio.paused);
    playingVideos.add(video);
    if (audio && !audio.paused) audio.pause();
  });
  video.addEventListener("pause", () => releaseVideoAudioSync(video));
  video.addEventListener("ended", () => releaseVideoAudioSync(video));
}

function releaseVideoAudioSync(video) {
  if (!playingVideos.delete(video) || playingVideos.size || !resumeMusicAfterVideo || !audio) return;
  audio.play().then(() => {
    resumeMusicAfterVideo = false;
    updateAudioControls(true);
  }).catch(() => {
    const message = document.querySelector("#audio-message");
    if (message) message.textContent = CONFIG.song.autoplayBlocked;
  });
}

function updateAudioControls(isPlaying) {
  const buttons = document.querySelectorAll('[data-action="play"], [data-action="music-toggle"]');
  const cd = document.querySelector("#cd");
  buttons.forEach((button) => {
    const isGlobal = button.dataset.action === "music-toggle";
    const label = isGlobal
      ? (isPlaying ? CONFIG.song.globalPause : CONFIG.song.globalPlay)
      : (isPlaying ? CONFIG.song.pause : CONFIG.song.play);
    if (isGlobal) {
      const caption = button.querySelector("[data-music-caption]");
      if (caption) caption.textContent = isPlaying ? "TAP TO PAUSE" : "TAP TO PLAY";
    } else {
      button.innerHTML = isPlaying
        ? '<span aria-hidden="true">Ⅱ</span>'
        : '<span class="play-icon" aria-hidden="true">▶</span>';
    }
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.setAttribute("aria-pressed", String(isPlaying));
    button.classList.toggle("is-playing", isPlaying && isGlobal);
  });
  if (cd) cd.classList.toggle("is-spinning", isPlaying);
}

function syncAudioProgress() {
  if (!audio) return;
  const seek = document.querySelector("#seek");
  const elapsed = document.querySelector("#elapsed");
  if (seek) seek.value = audio.duration ? String((audio.currentTime / audio.duration) * 100) : "0";
  if (elapsed) elapsed.textContent = formatTime(audio.currentTime);
}

function setAudioPosition(seconds) {
  if (!audio || !Number.isFinite(audio.duration)) return false;
  audio.currentTime = Math.min(Math.max(seconds, 0), audio.duration);
  audioStartApplied = true;
  syncAudioProgress();
  return true;
}

function waitForAudioMetadata() {
  ensureAudioPlayer();
  if (audio.error) return Promise.reject(new Error(CONFIG.song.error));
  if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const onLoaded = () => { cleanup(); resolve(); };
    const onError = () => { cleanup(); reject(new Error(CONFIG.song.error)); };
    const cleanup = () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("error", onError);
    };
    audio.addEventListener("loadedmetadata", onLoaded, { once: true });
    audio.addEventListener("error", onError, { once: true });
  });
}

async function attemptSongAutoplay() {
  const message = document.querySelector("#audio-message");
  try {
    await waitForAudioMetadata();
    if (currentScreen !== 2 || songHasPlayed || !audio.paused || playingVideos.size) return;
    if (!audioStartApplied) setAudioPosition(CONFIG.song.startAt);
    await audio.play();
    if (message) message.textContent = "";
  } catch {
    if (currentScreen === 2 && !songHasPlayed && message) message.textContent = CONFIG.song.autoplayBlocked;
  }
}

async function toggleAudio() {
  const message = document.querySelector("#audio-message");
  ensureAudioPlayer();
  if (audio.error) { if (message) message.textContent = CONFIG.song.error; return; }
  if (audio.paused) {
    try {
      if (message) message.textContent = CONFIG.song.loading;
      await waitForAudioMetadata();
      if (!songHasPlayed && !audioStartApplied) setAudioPosition(CONFIG.song.startAt);
      if (audio.ended) setAudioPosition(0);
      if (playingVideos.size) {
        resumeMusicAfterVideo = true;
        if (message) message.textContent = CONFIG.song.videoPauseMessage;
        return;
      }
      await audio.play();
      if (message) message.textContent = "";
    } catch { if (message) message.textContent = CONFIG.song.error; }
  } else {
    audio.pause();
  }
}

async function replayAudio() {
  const message = document.querySelector("#audio-message");
  ensureAudioPlayer();
  if (audio.error) { if (message) message.textContent = CONFIG.song.error; return; }
  try {
    if (message) message.textContent = CONFIG.song.loading;
    await waitForAudioMetadata();
    setAudioPosition(0);
    await audio.play();
    if (message) message.textContent = "";
  } catch {
    if (message) message.textContent = CONFIG.song.error;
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
