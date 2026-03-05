// ==============================
// Quiz Questions (Dynamic Array)
// ==============================

const questions = [
  {
    question: "Which planet is the smallest?",
    options: ["Pluto", "Earth", "Mercury", "Mars"],
    correct: 2
  },
   {
    question: "Which keyword is used to declare a variable with block scope that can be reassigned a value?",
    options: ["var", "let", "const", "static"],
    correct: 1
  },

  {
    question: "What does the === operator check for in JavaScript?",
    options: [
      "Only value equality.",
      "Only type equality.",
      "Both value and type equality.",
      "None of the above."
    ],
    correct: 2
  },

  {
    question: "What is the result of typeof null?",
    options: ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""],
    correct: 2
  },

  {
    question: "What value does an uninitialized variable declared with var have by default?",
    options: ["0", "null", "undefined", "NaN"],
    correct: 2
  },

  {
    question: "Which of the following is NOT a primitive data type in JavaScript?",
    options: ["Boolean", "Number", "Object", "String"],
    correct: 2
  },

  {
    question: "What is the output of 5 + 9 + \"2\" in JavaScript?",
    options: ["\"142\"", "\"592\"", "16", "\"NaN\""],
    correct: 0
  },

  {
    question: "What will the following code log to the console?\nfor (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 1); }",
    options: [
      "0, 1, 2",
      "1, 2, 3",
      "3, 3, 3",
      "undefined, undefined, undefined"
    ],
    correct: 2
  },

  {
    question: "Which statement is true about the NaN property in JavaScript?",
    options: [
      "NaN === NaN returns true.",
      "The typeof NaN returns \"string\".",
      "It represents a value that is not a legal number.",
      "Division by zero results in NaN."
    ],
    correct: 2
  }, {
    question: "Which fraction is the biggest?",
    options: ["3/5", "5/8", "1/2", "4/7"],
    correct: 1
  },


];

// ==============================
// Global Variables (State)
// ==============================

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;

// DOM Elements
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const finalScoreEl = document.getElementById("finalScore");
const percentageEl = document.getElementById("percentage");
const highScoreEl = document.getElementById("highScore");

// ==============================
// Load High Score
// ==============================

const loadHighScore = () => {
  const highScore = localStorage.getItem("highScore") || 0;
  highScoreEl.textContent = highScore;
};

loadHighScore();

// ==============================
// Start Quiz
// ==============================

document.getElementById("startBtn").addEventListener("click", startQuiz);

function startQuiz() {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  currentQuestionIndex = 0;
  score = 0;
  loadQuestion();
}

// ==============================
// Load Question
// ==============================

function loadQuestion() {
  resetTimer();
  startTimer();

  const currentQuestion = questions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.textContent = option;
    button.className =
      "w-full bg-purple-100 hover:bg-purple-200 px-4 py-2 rounded-lg transition";

    button.addEventListener("click", () => selectAnswer(index));

    optionsEl.appendChild(button);
  });

  updateProgressBar();
}

// ==============================
// Select Answer
// ==============================

function selectAnswer(selectedIndex) {
  const correctIndex = questions[currentQuestionIndex].correct;

  if (selectedIndex === correctIndex) {
    score++;
  }

  nextQuestion();
}

// ==============================
// Next Question
// ==============================

function nextQuestion() {
  clearInterval(timer);
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// ==============================
// Timer
// ==============================

function startTimer() {
  timeLeft = 15;
  timerEl.textContent = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      nextQuestion();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
}

// ==============================
// Progress Bar
// ==============================

function updateProgressBar() {
  const progress =
    ((currentQuestionIndex + 1) / questions.length) * 100;
  progressBar.style.width = progress + "%";
}

// ==============================
// Show Result
// ==============================

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const percentage = Math.round(
    (score / questions.length) * 100
  );

  finalScoreEl.textContent = `${score} / ${questions.length}`;
  percentageEl.textContent = percentage;

  saveHighScore(score);
}

// ==============================
// Save High Score
// ==============================

function saveHighScore(currentScore) {
  const highScore = localStorage.getItem("highScore") || 0;

  if (currentScore > highScore) {
    localStorage.setItem("highScore", currentScore);
  }
}

// ==============================
// Restart Quiz
// ==============================

document
  .getElementById("restartBtn")
  .addEventListener("click", () => {
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
    loadHighScore();
  });