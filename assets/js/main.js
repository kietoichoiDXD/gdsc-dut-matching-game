const ROUNDS = [
  { round: 1, images: [1, 2], cols: 2 },
  { round: 2, images: [1, 2, 3], cols: 3 },
  { round: 3, images: [4, 5, 6], cols: 3 },
  { round: 4, images: [1, 2, 3, 4], cols: 4 },
  { round: 5, images: [1, 2, 3, 4, 5], cols: 5 },
];

const FUN_FACTS = [
  "Thành viên của GDGoC - DUT không chỉ giới hạn ở sinh viên CNTT mà còn mở rộng cho mọi sinh viên đam mê công nghệ và sáng tạo!",
  "Ít ai biết GDGoC (Google Developer Groups on Campus) chính là tên gọi mới của Google Developer Student Clubs quen thuộc – cộng đồng sinh viên lập trình được Google hỗ trợ trên toàn cầu!",
  "Slogan đặc trưng của GDGoC - DUT là “By community, for community” – xây dựng sản phẩm công nghệ để giải quyết các vấn đề cộng đồng.",
  "UniHack là cuộc thi Hackathon thường niên lớn nhất vào mùa hè do GDGoC - DUT tổ chức dành cho sinh viên yêu thích công nghệ.",
  "Bước sang diện mạo mới sau tái cấu trúc, GDGoC - DUT quy tụ sức mạnh ở cả hai mảng Tech (Software, AI) lẫn Non-tech (Marketing, Business).",
  "Google vốn được đặt theo thuật ngữ toán học “Googol” (số 1 kèm 100 chữ số 0) để tượng trưng cho kho dữ liệu khổng lồ. Nhưng vì một sự cố gõ nhầm chính tả lúc đăng ký tên miền năm 1997, cái tên này đã vô tình biến thành Google như ngày nay!",
  "Giao diện trang chủ Google ban đầu vô cùng tối giản vì hai nhà sáng lập Larry Page và Sergey Brin chưa rành HTML.",
  "Logo Google dùng 3 màu cơ bản (Xanh dương, Đỏ, Vàng) nhưng lại cố tình chèn thêm màu Xanh lá (màu thứ cấp) ở chữ “l” – một chi tiết nhỏ thể hiện tinh thần phá cách, không đi theo lối mòn của Google!",
  "Một “thành phố Đà Nẵng thu nhỏ” chạy bằng AI: Giao diện website đăng ký của DevFest Da Nang 2026 được thiết kế như một mô hình thành phố Đà Nẵng thu nhỏ, và toàn bộ mã nguồn được đội ngũ tổ chức “vibe-code” bằng công cụ Gemini Argon.",
  "Đà Nẵng là một trong số ít thành phố có hai cộng đồng Google cùng hoạt động: Bên cạnh cộng đồng GDG MienTrung (chuyên về lập trình đa nền tảng) ra đời từ năm 2015, năm 2022 Đà Nẵng có thêm GDG Cloud Da Nang (tách ra để chuyên sâu về công nghệ Đám mây, dữ liệu và AI)."
]
  ;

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

const deck = document.getElementById("cardDeck");
const roundDisplay = document.querySelector(".round-current");
const movesDisplay = document.querySelector(".moves");
const timerDisplay = document.querySelector(".timer-display");
const restartBtn = document.getElementById("restartBtn");

const funFactModal = document.getElementById("funFactModal");
const funFactMascot = document.getElementById("funFactMascot");
const funFactRoundBadge = document.getElementById("funFactRoundBadge");
const funFactText = document.getElementById("funFactText");
const nextRoundBtn = document.getElementById("nextRoundBtn");

const resultModal = document.getElementById("resultModal");
const modalResultText = document.getElementById("modalResultText");
const playAgainBtn = document.getElementById("playAgainBtn");

const state = {
  currentRoundIndex: 0,
  totalMoves: 0,
  roundMatches: 0,
  cardsSelect: [],
  isLocked: false,
  hasStarted: false,
  isTimerRunning: false,
  accumulatedMs: 0,
  lastStartTime: 0,
  timerInterval: null,
  mismatchTimeout: null,
  modalTimeout: null,
  usedFactIndices: [],
  usedMascotIndices: [],
};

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

function getRandomUniqueItem(list, usedIndices) {
  if (usedIndices.length >= list.length) {
    usedIndices.length = 0;
  }
  let index;
  do {
    index = Math.floor(Math.random() * list.length);
  } while (usedIndices.includes(index));

  usedIndices.push(index);
  return list[index];
}

function getRandomFunFact() {
  return getRandomUniqueItem(FUN_FACTS, state.usedFactIndices);
}

function getRandomMascot() {
  return getRandomUniqueItem(MASCOTS, state.usedMascotIndices);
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
  state.mismatchTimeout = null;
  state.modalTimeout = null;

  resetTimer();
  state.totalMoves = 0;
  state.usedFactIndices = [];
  state.usedMascotIndices = [];
  movesDisplay.textContent = "0";

  funFactModal.classList.remove("is-open");
  funFactModal.setAttribute("aria-hidden", "true");
  resultModal.classList.remove("is-open");
  resultModal.setAttribute("aria-hidden", "true");

  initRound(0);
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
  const completedRound = ROUNDS[state.currentRoundIndex].round;
  funFactMascot.src = getRandomMascot();
  funFactRoundBadge.textContent = `Hoàn thành Round ${completedRound}/${ROUNDS.length}!`;
  funFactText.textContent = getRandomFunFact();

  // Re-trigger gift burst animation by cloning or toggling class
  funFactModal.classList.remove("is-open");
  void funFactModal.offsetWidth;
  funFactModal.classList.add("is-open");
  funFactModal.setAttribute("aria-hidden", "false");
}

function showFinalResultModal() {
  const totalTimeFormatted = formatTime(getElapsedMs());
  modalResultText.innerHTML = `
    <h2>Chúc mừng bạn!</h2>
    <p class="result-desc">Bạn đã chinh phục toàn bộ 5 Round của GDGoC - DUT Matching Game.</p>
    <div class="result-stats">
      <div class="result-stat-box">
        <span class="result-stat-label">Tổng thời gian</span>
        <span class="result-stat-value" style="color: #ea4335;">${totalTimeFormatted}</span>
      </div>
      <div class="result-stat-box">
        <span class="result-stat-label">Tổng lượt lật</span>
        <span class="result-stat-value" style="color: #4285f4;">${state.totalMoves}</span>
      </div>
    </div>
  `;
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

restartBtn.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", resetGame);
resetGame();
