const ROUNDS = [
  { round: 1, images: [1, 2], cols: 2 },
  { round: 2, images: [1, 2, 3], cols: 3 },
  { round: 3, images: [4, 5, 6], cols: 3 },
  { round: 4, images: [1, 2, 3, 4], cols: 4 },
  { round: 5, images: [1, 2, 3, 4, 5], cols: 5 },
];

const TRANSLATIONS = {
  vi: {
    subtitle: "Hoàn thành 5 Round thử thách trí nhớ cùng GDGoC - DUT!",
    langToggleText: "VI",
    langToggleTitle: "Đổi sang tiếng Anh",
    guideBtnTitle: "Hướng dẫn cách chơi",
    restartBtnTitle: "Chơi lại từ Round 1",
    guideBadge: "Hướng dẫn",
    guideTitle: "Cách chơi Matching Game",
    guideSteps: [
      "Chạm vào thẻ để lật và tìm các cặp hình giống nhau qua <strong>5 Round</strong> tăng dần độ khó (từ 2 đến 5 cặp thẻ).",
      "Mỗi lượt lật <strong>2 thẻ</strong>: nếu trùng khớp, thẻ sẽ giữ mở; nếu khác nhau, thẻ tự úp lại sau nửa giây để bạn ghi nhớ.",
      "Đồng hồ bắt đầu tính từ lần lật đầu tiên, tạm dừng khi mở hộp quà <strong>Fun Fact</strong> cuối mỗi vòng và chạy tiếp khi bấm <strong>Tiếp tục Round sau</strong>.",
      "Hoàn thành cả 5 Round với <strong>tối đa 50 giây và 50 lần lật.</strong>",
    ],
    guideStartBtn: "Bắt đầu chơi",
    guideResumeBtn: "Đã hiểu, chơi ngay!",
    countdownBadge: "Chuẩn bị sẵn sàng",
    countdownLabel: "Trò chơi sẽ bắt đầu sau...",
    roundComplete: (round, total) => `Hoàn thành Round ${round}/${total}!`,
    nextRoundBtn: "Tiếp tục Round sau",
    resultTitle: "Chúc mừng bạn!",
    resultDesc: "Bạn đã chinh phục toàn bộ 5 Round của GDGoC - DUT Matching Game.",
    resultTimeLabel: "Tổng thời gian",
    resultMovesLabel: "Tổng lượt lật",
    playAgainBtn: "Chơi lại",
    funFacts: [
      "Thành viên của GDGoC - DUT không chỉ giới hạn ở sinh viên CNTT mà còn mở rộng cho mọi sinh viên đam mê công nghệ và sáng tạo!",
      "Ít ai biết GDGoC (Google Developer Groups on Campus) chính là tên gọi mới của Google Developer Student Clubs quen thuộc – cộng đồng sinh viên lập trình được Google hỗ trợ trên toàn cầu!",
      "Slogan đặc trưng của GDGoC - DUT là “By community, for community” – xây dựng sản phẩm công nghệ để giải quyết các vấn đề cộng đồng.",
      "UniHack là cuộc thi Hackathon thường niên lớn nhất vào mùa hè do GDGoC - DUT tổ chức dành cho sinh viên yêu thích công nghệ.",
      "Bước sang diện mạo mới sau tái cấu trúc, GDGoC - DUT quy tụ sức mạnh ở cả hai mảng Tech (Software, AI) lẫn Non-tech (Marketing, Business).",
      "Google vốn được đặt theo thuật ngữ toán học “Googol” (số 1 kèm 100 chữ số 0) để tượng trưng cho kho dữ liệu khổng lồ. Nhưng vì một sự cố gõ nhầm chính tả lúc đăng ký tên miền năm 1997, cái tên này đã vô tình biến thành Google như ngày nay!",
      "Giao diện trang chủ Google ban đầu vô cùng tối giản vì hai nhà sáng lập Larry Page và Sergey Brin chưa rành HTML.",
      "Logo Google dùng 3 màu cơ bản (Xanh dương, Đỏ, Vàng) nhưng lại cố tình chèn thêm màu Xanh lá (màu thứ cấp) ở chữ “l” – một chi tiết nhỏ thể hiện tinh thần phá cách, không đi theo lối mòn của Google!",
      "Một “thành phố Đà Nẵng thu nhỏ” chạy bằng AI: Giao diện website đăng ký của DevFest Da Nang 2026 được thiết kế như một mô hình thành phố Đà Nẵng thu nhỏ, và toàn bộ mã nguồn được đội ngũ tổ chức “vibe-code” bằng công cụ Gemini Argon.",
      "Đà Nẵng là một trong số ít thành phố có hai cộng đồng Google cùng hoạt động: Bên cạnh cộng đồng GDG MienTrung (chuyên về lập trình đa nền tảng) ra đời từ năm 2015, năm 2022 Đà Nẵng có thêm GDG Cloud Da Nang (tách ra để chuyên sâu về công nghệ Đám mây, dữ liệu và AI).",
    ],
  },
  en: {
    subtitle: "Complete all 5 memory challenge rounds with GDGoC - DUT!",
    langToggleText: "EN",
    langToggleTitle: "Switch to Vietnamese",
    guideBtnTitle: "How to play",
    restartBtnTitle: "Restart from Round 1",
    guideBadge: "Guide",
    guideTitle: "How to Play Matching Game",
    guideSteps: [
      "Tap cards to flip and find matching pairs across <strong>5 Rounds</strong> of increasing difficulty (from 2 to 5 pairs).",
      "Flip <strong>2 cards</strong> per turn: matching pairs stay open, while mismatched cards flip back after half a second.",
      "The timer starts on your first flip, pauses when the <strong>Fun Fact</strong> gift opens after each round, and resumes when you click <strong>Next Round</strong>.",
      "Complete all 5 Rounds<strong> within 50 seconds and 50 flips.<strong>",
    ],
    guideStartBtn: "Start Game",
    guideResumeBtn: "Got it, let's play!",
    countdownBadge: "Get Ready",
    countdownLabel: "Game starts in...",
    roundComplete: (round, total) => `Round ${round}/${total} Complete!`,
    nextRoundBtn: "Next Round",
    resultTitle: "Congratulations!",
    resultDesc: "You conquered all 5 rounds of the GDGoC - DUT Matching Game.",
    resultTimeLabel: "Total Time",
    resultMovesLabel: "Total Moves",
    playAgainBtn: "Play Again",
    funFacts: [
      "GDGoC - DUT isn't limited to IT majors — it welcomes all students passionate about technology and creativity!",
      "GDGoC (Google Developer Groups on Campus) is the new name of the well-known Google Developer Student Clubs — a global Google-supported student developer community!",
      "GDGoC - DUT's signature slogan is “By community, for community” — building tech products to solve real community problems.",
      "UniHack is the largest annual summer Hackathon organized by GDGoC - DUT for tech-loving students.",
      "With its refreshed structure, GDGoC - DUT brings together talent across both Tech (Software, AI) and Non-tech (Marketing, Business).",
      "Google was inspired by the mathematical term “Googol” (1 followed by 100 zeros) to represent vast amounts of data — a spelling slip during domain registration in 1997 turned it into “Google”!",
      "Google's original homepage was famously minimalist simply because co-founders Larry Page and Sergey Brin weren't very familiar with HTML yet.",
      "The Google logo uses the 3 primary colors (Blue, Red, Yellow) plus a secondary color — Green — on the “l” as a subtle nod to breaking the mold!",
      "An AI-powered “miniature Da Nang”: DevFest Da Nang 2026's registration site was designed as a miniature Da Nang city, and its codebase was vibe-coded by the organizers using Gemini Argon.",
      "Da Nang is one of the few cities with two active Google communities: alongside GDG MienTrung (cross-platform development, founded in 2015), GDG Cloud Da Nang launched in 2022 to focus on Cloud, Data, and AI.",
    ],
  },
};

const MASCOTS = [
  "./assets/img/Mascot/Mascot_01.png",
  "./assets/img/Mascot/Mascot_02.png",
  "./assets/img/Mascot/Mascot_03.png",
  "./assets/img/Mascot/Mascot_04.png",
  "./assets/img/Mascot/Mascot_05.png",
  "./assets/img/Mascot/Mascot_06.png",
  "./assets/img/Mascot/Mascot_07.png",
  "./assets/img/Mascot/Mascot_08.png",
  "./assets/img/Mascot/Mascot_09.png",
];

const START_COUNTDOWN_SECONDS = 5;

const deck = document.getElementById("cardDeck");
const gameSubtitle = document.getElementById("gameSubtitle");
const roundDisplay = document.querySelector(".round-current");
const movesDisplay = document.querySelector(".moves");
const timerDisplay = document.querySelector(".timer-display");
const langToggleBtn = document.getElementById("langToggleBtn");
const langToggleText = document.getElementById("langToggleText");
const restartBtn = document.getElementById("restartBtn");
const guideBtn = document.getElementById("guideBtn");

const languageModal = document.getElementById("languageModal");
const languageOptionButtons = document.querySelectorAll(".language-option-btn");

const guideModal = document.getElementById("guideModal");
const guideBadge = document.getElementById("guideBadge");
const guideTitle = document.getElementById("guideTitle");
const guideStepElements = [
  document.getElementById("guideStep1"),
  document.getElementById("guideStep2"),
  document.getElementById("guideStep3"),
  document.getElementById("guideStep4"),
];
const closeGuideBtn = document.getElementById("closeGuideBtn");
const countdownModal = document.getElementById("countdownModal");
const countdownBadge = document.getElementById("countdownBadge");
const countdownNumber = document.getElementById("countdownNumber");
const countdownLabel = document.getElementById("countdownLabel");

const funFactModal = document.getElementById("funFactModal");
const funFactMascot = document.getElementById("funFactMascot");
const funFactRoundBadge = document.getElementById("funFactRoundBadge");
const funFactText = document.getElementById("funFactText");
const nextRoundBtn = document.getElementById("nextRoundBtn");

const resultModal = document.getElementById("resultModal");
const modalResultText = document.getElementById("modalResultText");
const playAgainBtn = document.getElementById("playAgainBtn");

const state = {
  lang: "vi",
  currentRoundIndex: 0,
  currentFactIndex: 0,
  totalMoves: 0,
  roundMatches: 0,
  cardsSelect: [],
  isLocked: false,
  hasStarted: false,
  isTimerRunning: false,
  wasTimerRunningBeforeGuide: false,
  isIntroGuidePending: false,
  accumulatedMs: 0,
  lastStartTime: 0,
  timerInterval: null,
  countdownInterval: null,
  mismatchTimeout: null,
  modalTimeout: null,
  usedFactIndices: [],
  usedMascotIndices: [],
};

const preloadedImages = new Map();

function collectGameImageUrls() {
  const cardUrls = Array.from(
    new Set(ROUNDS.flatMap((roundConfig) => roundConfig.images))
  ).map((value) => `./assets/img/AnhMoi/${value}.png`);

  return ["./assets/img/AnhCu/card.png", ...cardUrls, ...MASCOTS];
}

function preloadSingleImage(url) {
  if (preloadedImages.has(url)) {
    return Promise.resolve(preloadedImages.get(url));
  }

  return new Promise((resolve) => {
    const img = new Image();
    const finish = () => {
      preloadedImages.set(url, img);
      resolve(img);
    };

    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => { }).finally(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = url;
  });
}

function preloadAllImages() {
  return Promise.all(collectGameImageUrls().map(preloadSingleImage));
}

function formatTime(ms) {
  const totalTenths = Math.floor(ms / 100);
  const tenths = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  return `${mm}:${ss}.${tenths}`;
}

function getElapsedMs() {
  if (!state.isTimerRunning) {
    return state.accumulatedMs;
  }
  return state.accumulatedMs + (Date.now() - state.lastStartTime);
}

function updateTimerUI() {
  timerDisplay.textContent = formatTime(getElapsedMs());
}

function startTimer() {
  if (state.isTimerRunning) return;
  state.isTimerRunning = true;
  state.lastStartTime = Date.now();
  clearInterval(state.timerInterval);
  state.timerInterval = setInterval(updateTimerUI, 100);
}

function pauseTimer() {
  if (!state.isTimerRunning) return;
  state.accumulatedMs += Date.now() - state.lastStartTime;
  state.isTimerRunning = false;
  clearInterval(state.timerInterval);
  state.timerInterval = null;
  updateTimerUI();
}

function resetTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = null;
  state.isTimerRunning = false;
  state.hasStarted = false;
  state.accumulatedMs = 0;
  state.lastStartTime = 0;
  updateTimerUI();
}

// Fisher-Yates shuffle
function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getRandomUniqueIndex(length, usedIndices) {
  if (usedIndices.length >= length) {
    usedIndices.length = 0;
  }
  let index;
  do {
    index = Math.floor(Math.random() * length);
  } while (usedIndices.includes(index));

  usedIndices.push(index);
  return index;
}

function getRandomMascot() {
  const index = getRandomUniqueIndex(MASCOTS.length, state.usedMascotIndices);
  return MASCOTS[index];
}

function getTexts() {
  return TRANSLATIONS[state.lang] || TRANSLATIONS.vi;
}

function renderFunFactContent() {
  const t = getTexts();
  const completedRound = ROUNDS[state.currentRoundIndex].round;
  funFactRoundBadge.textContent = t.roundComplete(completedRound, ROUNDS.length);
  funFactText.textContent = t.funFacts[state.currentFactIndex] || "";
}

function renderResultContent() {
  const t = getTexts();
  const totalTimeFormatted = formatTime(getElapsedMs());
  modalResultText.innerHTML = `
    <h2>${t.resultTitle}</h2>
    <p class="result-desc">${t.resultDesc}</p>
    <div class="result-stats">
      <div class="result-stat-box">
        <span class="result-stat-label">${t.resultTimeLabel}</span>
        <span class="result-stat-value" style="color: #ea4335;">${totalTimeFormatted}</span>
      </div>
      <div class="result-stat-box">
        <span class="result-stat-label">${t.resultMovesLabel}</span>
        <span class="result-stat-value" style="color: #4285f4;">${state.totalMoves}</span>
      </div>
    </div>
  `;
}

function applyTranslations() {
  const t = getTexts();
  document.documentElement.lang = state.lang;

  gameSubtitle.textContent = t.subtitle;
  langToggleText.textContent = t.langToggleText;
  langToggleBtn.title = t.langToggleTitle;
  langToggleBtn.setAttribute("aria-label", t.langToggleTitle);
  guideBtn.title = t.guideBtnTitle;
  guideBtn.setAttribute("aria-label", t.guideBtnTitle);
  restartBtn.title = t.restartBtnTitle;
  restartBtn.setAttribute("aria-label", t.restartBtnTitle);

  guideBadge.textContent = t.guideBadge;
  guideTitle.textContent = t.guideTitle;
  guideStepElements.forEach((el, idx) => {
    if (el && t.guideSteps[idx]) {
      el.innerHTML = t.guideSteps[idx];
    }
  });
  closeGuideBtn.textContent = state.isIntroGuidePending
    ? t.guideStartBtn
    : t.guideResumeBtn;

  countdownBadge.textContent = t.countdownBadge;
  countdownLabel.textContent = t.countdownLabel;
  nextRoundBtn.textContent = t.nextRoundBtn;
  playAgainBtn.textContent = t.playAgainBtn;

  if (funFactModal.classList.contains("is-open")) {
    renderFunFactContent();
  }
  if (resultModal.classList.contains("is-open")) {
    renderResultContent();
  }
}

function setLanguage(lang) {
  state.lang = TRANSLATIONS[lang] ? lang : "vi";
  applyTranslations();
}

function initRound(roundIndex) {
  const config = ROUNDS[roundIndex];
  const cardValues = shuffle([...config.images, ...config.images]);

  state.currentRoundIndex = roundIndex;
  state.roundMatches = 0;
  state.cardsSelect = [];
  state.isLocked = false;

  roundDisplay.textContent = config.round;
  deck.setAttribute("data-round", config.round);
  deck.innerHTML = "";

  const fragment = document.createDocumentFragment();
  cardValues.forEach((value) => {
    const cardEl = document.createElement("div");
    cardEl.className = "card";
    cardEl.dataset.cardValue = value;

    const imgEl = document.createElement("img");
    imgEl.className = "hidden";
    imgEl.src = `./assets/img/AnhMoi/${value}.png`;
    imgEl.alt = `Card ${value}`;

    cardEl.appendChild(imgEl);
    fragment.appendChild(cardEl);
  });

  deck.appendChild(fragment);
}

function resetGame() {
  clearTimeout(state.mismatchTimeout);
  clearTimeout(state.modalTimeout);
  clearInterval(state.countdownInterval);
  state.mismatchTimeout = null;
  state.modalTimeout = null;
  state.countdownInterval = null;
  state.isIntroGuidePending = false;

  resetTimer();
  state.totalMoves = 0;
  state.wasTimerRunningBeforeGuide = false;
  state.usedFactIndices = [];
  state.usedMascotIndices = [];
  movesDisplay.textContent = "0";

  guideModal.classList.remove("is-open");
  guideModal.setAttribute("aria-hidden", "true");
  closeGuideBtn.textContent = getTexts().guideResumeBtn;
  countdownModal.classList.remove("is-open");
  countdownModal.setAttribute("aria-hidden", "true");
  funFactModal.classList.remove("is-open");
  funFactModal.setAttribute("aria-hidden", "true");
  resultModal.classList.remove("is-open");
  resultModal.setAttribute("aria-hidden", "true");

  initRound(0);
}

function openLanguageModal() {
  languageModal.classList.add("is-open");
  languageModal.setAttribute("aria-hidden", "false");
}

function selectInitialLanguage(lang) {
  setLanguage(lang);
  languageModal.classList.remove("is-open");
  languageModal.setAttribute("aria-hidden", "true");
  openIntroGuide();
}

function openIntroGuide() {
  state.isIntroGuidePending = true;
  closeGuideBtn.textContent = getTexts().guideStartBtn;
  guideModal.classList.add("is-open");
  guideModal.setAttribute("aria-hidden", "false");
}

function openGuideModal() {
  if (
    languageModal.classList.contains("is-open") ||
    guideModal.classList.contains("is-open") ||
    countdownModal.classList.contains("is-open")
  ) {
    return;
  }
  state.isIntroGuidePending = false;
  state.wasTimerRunningBeforeGuide = state.isTimerRunning;
  pauseTimer();
  closeGuideBtn.textContent = getTexts().guideResumeBtn;
  guideModal.classList.add("is-open");
  guideModal.setAttribute("aria-hidden", "false");
}

function startCountdown() {
  clearInterval(state.countdownInterval);
  let remaining = START_COUNTDOWN_SECONDS;

  const renderStep = () => {
    countdownNumber.textContent = remaining;
    countdownNumber.setAttribute("data-step", remaining);
    countdownNumber.style.animation = "none";
    void countdownNumber.offsetWidth;
    countdownNumber.style.animation = "";
  };

  renderStep();
  countdownModal.classList.add("is-open");
  countdownModal.setAttribute("aria-hidden", "false");

  state.countdownInterval = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      clearInterval(state.countdownInterval);
      state.countdownInterval = null;
      countdownModal.classList.remove("is-open");
      countdownModal.setAttribute("aria-hidden", "true");
      return;
    }
    renderStep();
  }, 1000);
}

function closeGuideModal() {
  if (!guideModal.classList.contains("is-open")) return;
  guideModal.classList.remove("is-open");
  guideModal.setAttribute("aria-hidden", "true");

  if (state.isIntroGuidePending) {
    state.isIntroGuidePending = false;
    startCountdown();
    return;
  }

  const hasOtherModalOpen =
    funFactModal.classList.contains("is-open") ||
    resultModal.classList.contains("is-open");
  if (state.wasTimerRunningBeforeGuide && !hasOtherModalOpen) {
    startTimer();
  }
  state.wasTimerRunningBeforeGuide = false;
}

function flipCard(card) {
  card.classList.add("open", "show");
  const img = card.querySelector("img");
  if (img) img.classList.remove("hidden");
}

function hideCard(card) {
  card.classList.remove("open", "show");
  const img = card.querySelector("img");
  if (img) img.classList.add("hidden");
}

function showRoundFunFactModal() {
  const t = getTexts();
  state.currentFactIndex = getRandomUniqueIndex(
    t.funFacts.length,
    state.usedFactIndices
  );
  funFactMascot.src = getRandomMascot();
  renderFunFactContent();

  // Re-trigger gift burst animation by cloning or toggling class
  funFactModal.classList.remove("is-open");
  void funFactModal.offsetWidth;
  funFactModal.classList.add("is-open");
  funFactModal.setAttribute("aria-hidden", "false");
}

function showFinalResultModal() {
  renderResultContent();
  resultModal.classList.add("is-open");
  resultModal.setAttribute("aria-hidden", "false");
}

function handleMatch() {
  const [firstCard, secondCard] = state.cardsSelect;
  firstCard.classList.remove("open", "show");
  firstCard.classList.add("match");
  secondCard.classList.remove("open", "show");
  secondCard.classList.add("match");

  state.cardsSelect = [];
  state.roundMatches++;
  state.isLocked = false;

  const targetPairs = ROUNDS[state.currentRoundIndex].images.length;
  if (state.roundMatches === targetPairs) {
    pauseTimer();

    if (state.currentRoundIndex < ROUNDS.length - 1) {
      state.modalTimeout = setTimeout(() => {
        showRoundFunFactModal();
      }, 280);
    } else {
      state.modalTimeout = setTimeout(() => {
        showFinalResultModal();
      }, 280);
    }
  }
}

function handleMismatch() {
  state.mismatchTimeout = setTimeout(() => {
    state.cardsSelect.forEach((card) => hideCard(card));
    state.cardsSelect = [];
    state.isLocked = false;
  }, 550);
}

deck.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card || state.isLocked) return;
  if (card.classList.contains("open") || card.classList.contains("match")) return;
  if (state.cardsSelect.length >= 2) return;

  if (!state.hasStarted) {
    state.hasStarted = true;
    startTimer();
  }

  flipCard(card);
  state.cardsSelect.push(card);

  if (state.cardsSelect.length === 2) {
    state.isLocked = true;
    state.totalMoves++;
    movesDisplay.textContent = state.totalMoves;

    const [firstCard, secondCard] = state.cardsSelect;
    if (firstCard.dataset.cardValue === secondCard.dataset.cardValue) {
      handleMatch();
    } else {
      handleMismatch();
    }
  }
});

nextRoundBtn.addEventListener("click", () => {
  funFactModal.classList.remove("is-open");
  funFactModal.setAttribute("aria-hidden", "true");
  initRound(state.currentRoundIndex + 1);
  startTimer();
});

languageOptionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectInitialLanguage(btn.dataset.lang);
  });
});

langToggleBtn.addEventListener("click", () => {
  setLanguage(state.lang === "vi" ? "en" : "vi");
});

guideBtn.addEventListener("click", openGuideModal);
closeGuideBtn.addEventListener("click", closeGuideModal);
guideModal.addEventListener("click", (e) => {
  if (e.target === guideModal && !state.isIntroGuidePending) {
    closeGuideModal();
  }
});
document.addEventListener("keydown", (e) => {
  if (
    e.key === "Escape" &&
    guideModal.classList.contains("is-open") &&
    !state.isIntroGuidePending
  ) {
    closeGuideModal();
  }
});

restartBtn.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", resetGame);
applyTranslations();
resetGame();
preloadAllImages();
openLanguageModal();
