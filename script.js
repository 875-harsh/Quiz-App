const questions = [
  {
    question: "Which language is used to structure web pages?",
    answers: [
      { text: "HTML", correct: true },
      { text: "Python", correct: false },
      { text: "Java", correct: false },
      { text: "C++", correct: false }
    ]
  },
  {
    question: "Which language is responsible for styling web pages?",
    answers: [
      { text: "CSS", correct: true },
      { text: "Java", correct: false },
      { text: "Ruby", correct: false },
      { text: "Swift", correct: false }
    ]
  },
  {
    question: "Which programming language runs natively in the browser?",
    answers: [
      { text: "JavaScript", correct: true },
      { text: "PHP", correct: false },
      { text: "Kotlin", correct: false },
      { text: "Go", correct: false }
    ]
  },
  {
    question: "What does 'DOM' stand for?",
    answers: [
      { text: "Document Object Model", correct: true },
      { text: "Data Object Management", correct: false },
      { text: "Dynamic Output Method", correct: false },
      { text: "Desktop Object Mode", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to link an external CSS file?",
    answers: [
      { text: "<link>", correct: true },
      { text: "<script>", correct: false },
      { text: "<style>", correct: false },
      { text: "<css>", correct: false }
    ]
  },
  {
    question: "Which CSS property controls the space inside an element?",
    answers: [
      { text: "padding", correct: true },
      { text: "margin", correct: false },
      { text: "border", correct: false },
      { text: "spacing", correct: false }
    ]
  },
  {
    question: "In JavaScript, which keyword declares a block-scoped variable?",
    answers: [
      { text: "let", correct: true },
      { text: "var", correct: false },
      { text: "define", correct: false },
      { text: "int", correct: false }
    ]
  },
  {
    question: "What is the correct way to select an element by ID in JavaScript?",
    answers: [
      { text: "document.getElementById()", correct: true },
      { text: "document.getElement()", correct: false },
      { text: "document.queryId()", correct: false },
      { text: "document.findById()", correct: false }
    ]
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    answers: [
      { text: "character", correct: true },
      { text: "string", correct: false },
      { text: "boolean", correct: false },
      { text: "undefined", correct: false }
    ]
  },
  {
    question: "What does 'API' stand for in web development?",
    answers: [
      { text: "Application Programming Interface", correct: true },
      { text: "Automated Page Integration", correct: false },
      { text: "Application Process Interaction", correct: false },
      { text: "Advanced Programming Index", correct: false }
    ]
  }
];

const TIMER_SECONDS = 15;
const CIRCUMFERENCE_SMALL = 94.25;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const retryBtn = document.getElementById("retry-btn");
const nextBtn = document.getElementById("next-btn");
const optionsGrid = document.getElementById("options-grid");
const questionText = document.getElementById("question-text");
const questionCounter = document.getElementById("question-counter");
const progressFill = document.getElementById("progress-fill");
const timerLabel = document.getElementById("timer-label");
const timerRingBar = document.getElementById("timer-ring-bar");
const resultScoreNum = document.getElementById("result-score-num");
const resultScoreTotal = document.getElementById("result-score-total");
const resultMessage = document.getElementById("result-message");
const resultRingBar = document.getElementById("result-ring-bar");
const statCorrect = document.getElementById("stat-correct");
const statWrong = document.getElementById("stat-wrong");

const OPTION_LETTERS = ["A", "B", "C", "D"];

let currentIndex = 0;
let score = 0;
let timerInterval = null;
let timeLeft = TIMER_SECONDS;
let answered = false;

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.add("hidden"));
  screen.classList.remove("hidden");
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  showScreen(quizScreen);
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  nextBtn.classList.add("hidden");
  optionsGrid.innerHTML = "";

  const q = questions[currentIndex];
  questionText.textContent = q.question;
  questionCounter.textContent = `Question ${currentIndex + 1} of ${questions.length}`;

  const progress = (currentIndex / questions.length) * 100;
  progressFill.style.width = progress + "%";

  q.answers.forEach((answer, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.setAttribute("aria-label", `Option ${OPTION_LETTERS[i]}: ${answer.text}`);

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = OPTION_LETTERS[i];

    const label = document.createElement("span");
    label.textContent = answer.text;

    btn.appendChild(letter);
    btn.appendChild(label);

    if (answer.correct) btn.dataset.correct = "true";
    btn.addEventListener("click", handleAnswer);
    optionsGrid.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = TIMER_SECONDS;
  updateTimerUI(timeLeft);

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI(timeLeft);
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      autoTimeout();
    }
  }, 1000);
}

function updateTimerUI(seconds) {
  timerLabel.textContent = seconds;
  const offset = CIRCUMFERENCE_SMALL - (seconds / TIMER_SECONDS) * CIRCUMFERENCE_SMALL;
  timerRingBar.style.strokeDashoffset = offset;

  timerRingBar.classList.remove("warning", "danger");
  if (seconds <= 5) {
    timerRingBar.classList.add("danger");
  } else if (seconds <= 8) {
    timerRingBar.classList.add("warning");
  }
}

function autoTimeout() {
  if (answered) return;
  answered = true;
  Array.from(optionsGrid.children).forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.correct === "true") btn.classList.add("correct");
  });
  nextBtn.classList.remove("hidden");
}

function handleAnswer(e) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const selected = e.currentTarget;
  const isCorrect = selected.dataset.correct === "true";

  if (isCorrect) {
    score++;
    selected.classList.add("correct");
  } else {
    selected.classList.add("wrong");
    Array.from(optionsGrid.children).forEach(btn => {
      if (btn.dataset.correct === "true") btn.classList.add("correct");
    });
  }

  Array.from(optionsGrid.children).forEach(btn => {
    btn.disabled = true;
  });

  const isLast = currentIndex === questions.length - 1;
  nextBtn.textContent = isLast ? "Finish" : "Next \u2192";
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  clearInterval(timerInterval);
  progressFill.style.width = "100%";

  showScreen(resultScreen);

  resultScoreNum.textContent = score;
  resultScoreTotal.textContent = "/" + questions.length;
  statCorrect.textContent = score;
  statWrong.textContent = questions.length - score;

  const pct = score / questions.length;
  let message;
  if (pct >= 0.9) {
    message = "Excellent! You're a Quiz Master! \uD83C\uDFC6";
  } else if (pct >= 0.7) {
    message = "Great job! Well done! \uD83D\uDC4F";
  } else if (pct >= 0.5) {
    message = "Good effort! Keep practicing! \uD83D\uDCAA";
  } else {
    message = "Keep learning and try again! \uD83D\uDCDA";
  }
  resultMessage.textContent = message;

  const circumference = 314.16;
  const dashOffset = circumference - pct * circumference;
  setTimeout(() => {
    resultRingBar.style.strokeDashoffset = dashOffset;
  }, 100);
}

startBtn.addEventListener("click", startQuiz);
retryBtn.addEventListener("click", startQuiz);
