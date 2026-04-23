const QUESTION_BANK = [
  {
    question: "Which keyword is block-scoped and can be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 1,
  },
  {
    question: "Which keyword is block-scoped and cannot be reassigned?",
    options: ["let", "var", "const", "define"],
    answer: 2,
  },
  {
    question: "What is the result of typeof null in JavaScript?",
    options: ["null", "object", "undefined", "boolean"],
    answer: 1,
  },
  {
    question: "Which operator checks both value and type?",
    options: ["==", "===", "=", "!="],
    answer: 1,
  },
  {
    question: "What will Number('42') return?",
    options: ["'42'", "NaN", "42", "undefined"],
    answer: 2,
  },
  {
    question: "Which method converts JSON string to JavaScript object?",
    options: ["JSON.make", "JSON.stringify", "JSON.parse", "JSON.object"],
    answer: 2,
  },
  {
    question: "Which method converts JavaScript object to JSON string?",
    options: [
      "JSON.toObj",
      "JSON.stringify",
      "JSON.parse",
      "JSON.encodeObject",
    ],
    answer: 1,
  },
  {
    question: "What does NaN stand for?",
    options: [
      "Not a Number",
      "No any Number",
      "Null and Number",
      "Negative as Number",
    ],
    answer: 0,
  },
  {
    question: "Which value is falsy in JavaScript?",
    options: ["'0'", "[]", "0", "{}"],
    answer: 2,
  },
  {
    question: "Which method removes last element from an array?",
    options: ["shift()", "pop()", "slice()", "removeLast()"],
    answer: 1,
  },
  {
    question: "Which method adds element at end of an array?",
    options: ["push()", "unshift()", "add()", "append()"],
    answer: 0,
  },
  {
    question: "Which method creates a new array by transforming each element?",
    options: ["forEach()", "map()", "filter()", "reduce()"],
    answer: 1,
  },
  {
    question: "Which array method returns elements that pass a test?",
    options: ["filter()", "map()", "findIndex()", "includes()"],
    answer: 0,
  },
  {
    question: "Which method executes a reducer function on array values?",
    options: ["map()", "reduce()", "forEach()", "some()"],
    answer: 1,
  },
  {
    question: "What does forEach() return?",
    options: ["New array", "Boolean", "Undefined", "Object"],
    answer: 2,
  },
  {
    question: "Which loop is guaranteed to run at least once?",
    options: ["for", "while", "do...while", "for...in"],
    answer: 2,
  },
  {
    question: "for...of is mainly used to iterate over:",
    options: [
      "Object keys",
      "Iterable values",
      "Function arguments only",
      "CSS styles",
    ],
    answer: 1,
  },
  {
    question: "for...in is commonly used to iterate over:",
    options: [
      "Array values only",
      "Set values",
      "Object property keys",
      "Map entries",
    ],
    answer: 2,
  },
  {
    question: "Which statement can exit a loop immediately?",
    options: ["continue", "break", "return false", "skip"],
    answer: 1,
  },
  {
    question: "Which statement skips current loop iteration and goes next?",
    options: ["stop", "break", "continue", "pass"],
    answer: 2,
  },
  {
    question: "What is hoisting in JavaScript?",
    options: [
      "Moving code to external file",
      "Using async functions",
      "Behavior where declarations are processed before execution",
      "Converting object to string",
    ],
    answer: 2,
  },
  {
    question: "Which declaration has temporal dead zone behavior?",
    options: ["var", "function", "let and const", "none"],
    answer: 2,
  },
  {
    question: "What is a closure?",
    options: [
      "A closed browser tab",
      "A function with access to outer lexical scope",
      "A method inside class only",
      "A loop end statement",
    ],
    answer: 1,
  },
  {
    question: "In browser global scope, window refers to:",
    options: [
      "Only document",
      "Global object",
      "A local function",
      "A CSS node",
    ],
    answer: 1,
  },
  {
    question: "Which method selects the first element matching a CSS selector?",
    options: [
      "getElementById",
      "querySelector",
      "querySelectorAll",
      "getElementsByClassName",
    ],
    answer: 1,
  },
  {
    question: "Which method returns a NodeList of matching elements?",
    options: ["querySelectorAll", "querySelector", "getElementById", "closest"],
    answer: 0,
  },
  {
    question: "Which event fires when HTML is fully loaded and parsed?",
    options: ["load", "DOMContentLoaded", "ready", "open"],
    answer: 1,
  },
  {
    question: "Which method is commonly used to attach an event handler?",
    options: ["on()", "bindEvent()", "addEventListener()", "eventAttach()"],
    answer: 2,
  },
  {
    question: "event.preventDefault() is used to:",
    options: [
      "Stop event bubbling",
      "Prevent default browser behavior",
      "Remove event listener",
      "Trigger another event",
    ],
    answer: 1,
  },
  {
    question: "event.stopPropagation() is used to:",
    options: [
      "Prevent default behavior",
      "Stop event from bubbling to parent",
      "Cancel timer",
      "Reset target value",
    ],
    answer: 1,
  },
  {
    question: "Which property safely sets plain text in an element?",
    options: ["innerHTML", "outerHTML", "textContent", "htmlText"],
    answer: 2,
  },
  {
    question: "Using unsanitized innerHTML with user input can cause:",
    options: [
      "Memory leak only",
      "XSS vulnerability",
      "Syntax highlighting",
      "CORS policy update",
    ],
    answer: 1,
  },
  {
    question: "Which API stores data with no expiration in browser?",
    options: ["sessionStorage", "localStorage", "cookies only", "cacheStorage"],
    answer: 1,
  },
  {
    question: "sessionStorage data usually persists until:",
    options: [
      "System restart",
      "Browser update",
      "Tab/session closes",
      "Forever",
    ],
    answer: 2,
  },
  {
    question:
      "Which keyword is used to handle asynchronous results in promises?",
    options: ["await", "defer", "pause", "listen"],
    answer: 0,
  },
  {
    question: "A function marked async always returns:",
    options: ["Number", "Promise", "Boolean", "Array"],
    answer: 1,
  },
  {
    question: "Which Promise method handles successful result?",
    options: ["catch()", "then()", "finally()", "done()"],
    answer: 1,
  },
  {
    question: "Which Promise method handles error/rejection?",
    options: ["resolve()", "reject()", "catch()", "pass()"],
    answer: 2,
  },
  {
    question: "Which Promise method runs regardless of success or failure?",
    options: ["always()", "finally()", "then()", "complete()"],
    answer: 1,
  },
  {
    question: "fetch() returns:",
    options: ["Direct JSON", "Promise", "Only string", "DOM node"],
    answer: 1,
  },
  {
    question: "To parse fetch response body as JSON, use:",
    options: [
      "response.toJSON()",
      "response.parse()",
      "response.json()",
      "JSON.make(response)",
    ],
    answer: 2,
  },
  {
    question: "Which keyword throws a custom error?",
    options: ["error", "catch", "throw", "fail"],
    answer: 2,
  },
  {
    question: "Which block handles thrown exceptions?",
    options: ["if", "for", "catch", "switch"],
    answer: 2,
  },
  {
    question: "What does setTimeout do?",
    options: [
      "Repeats callback forever",
      "Executes callback once after delay",
      "Executes immediately only",
      "Blocks thread",
    ],
    answer: 1,
  },
  {
    question: "What does setInterval do?",
    options: [
      "Runs callback once",
      "Runs callback repeatedly after fixed delay",
      "Stops all timers",
      "Runs only on user click",
    ],
    answer: 1,
  },
  {
    question: "Which function can stop an interval created by setInterval?",
    options: [
      "stopInterval()",
      "clearTimeout()",
      "clearInterval()",
      "cancelLoop()",
    ],
    answer: 2,
  },
  {
    question: "The value of this in an arrow function is:",
    options: [
      "Always window",
      "Lexically inherited from surrounding scope",
      "Always event target",
      "Always undefined",
    ],
    answer: 1,
  },
  {
    question: "Which method creates a shallow copy of array portion?",
    options: ["splice()", "slice()", "split()", "copy()"],
    answer: 1,
  },
  {
    question: "splice() is mainly used to:",
    options: [
      "Create immutable copy",
      "Add/remove elements in place",
      "Convert array to object",
      "Find element index",
    ],
    answer: 1,
  },
  {
    question: "Which method joins array elements into string?",
    options: ["concat()", "join()", "merge()", "combine()"],
    answer: 1,
  },
  {
    question: "Which method checks if array contains a value?",
    options: ["has()", "exists()", "includes()", "containsValue()"],
    answer: 2,
  },
  {
    question: "What does Object.keys(obj) return?",
    options: [
      "Object values",
      "Array of property names",
      "Array of key-value pairs",
      "Boolean",
    ],
    answer: 1,
  },
  {
    question: "What does Object.values(obj) return?",
    options: [
      "Array of property values",
      "Array of key names",
      "JSON string",
      "Map object",
    ],
    answer: 0,
  },
  {
    question: "What does Object.entries(obj) return?",
    options: [
      "Set of keys",
      "Array of [key, value] pairs",
      "Object copy",
      "Single tuple",
    ],
    answer: 1,
  },
  {
    question: "Which statement is true about const arrays?",
    options: [
      "Elements cannot be changed",
      "Reference cannot be reassigned but elements can mutate",
      "Array length must stay 0",
      "const arrays are immutable by default",
    ],
    answer: 1,
  },
  {
    question:
      "Which operator can provide fallback value when left side is null/undefined?",
    options: ["||", "&&", "??", "?:"],
    answer: 2,
  },
  {
    question: "Optional chaining syntax is:",
    options: ["obj->prop", "obj?.prop", "obj::prop", "obj??.prop"],
    answer: 1,
  },
  {
    question: "Template literals use which delimiters?",
    options: ["Single quotes", "Double quotes", "Backticks", "Square brackets"],
    answer: 2,
  },
  {
    question: "Which statement about strict mode is correct?",
    options: [
      "It is enabled by default in all old scripts",
      "It catches some silent errors and disallows unsafe actions",
      "It disables let and const",
      "It only affects CSS",
    ],
    answer: 1,
  },
  {
    question: "Which value is returned by parseInt('10.8')?",
    options: ["10.8", "11", "10", "NaN"],
    answer: 2,
  },
  {
    question: "Which value is returned by parseFloat('10.8px')?",
    options: ["10", "10.8", "NaN", "0"],
    answer: 1,
  },
  {
    question: "Which method rounds 4.6 to nearest integer?",
    options: ["Math.floor", "Math.ceil", "Math.round", "Math.trunc"],
    answer: 2,
  },
  {
    question: "Math.floor(4.9) returns:",
    options: ["5", "4", "4.9", "0"],
    answer: 1,
  },
  {
    question: "Math.ceil(4.1) returns:",
    options: ["5", "4", "4.1", "0"],
    answer: 0,
  },
  {
    question: "Which expression converts value to boolean?",
    options: [
      "Boolean(value)",
      "value.toBool()",
      "parseBool(value)",
      "new Bool(value)",
    ],
    answer: 0,
  },
  {
    question: "What does Array.isArray(value) check?",
    options: [
      "If value is object",
      "If value is array",
      "If value is iterable",
      "If value has length",
    ],
    answer: 1,
  },
  {
    question: "Which keyword defines a class in modern JavaScript?",
    options: ["prototype", "constructor", "class", "object"],
    answer: 2,
  },
  {
    question: "Inside a class, constructor is used to:",
    options: [
      "Delete instance",
      "Initialize object state",
      "Handle events",
      "Create async loop",
    ],
    answer: 1,
  },
  {
    question: "Which keyword is used for inheritance between classes?",
    options: ["inherits", "extends", "implements", "superclass"],
    answer: 1,
  },
  {
    question: "Which keyword calls parent class constructor?",
    options: ["parent()", "this()", "super()", "base()"],
    answer: 2,
  },
  {
    question: "What does the spread operator (...) do in arrays?",
    options: [
      "Deletes array",
      "Expands iterable elements",
      "Sorts numbers",
      "Converts to object only",
    ],
    answer: 1,
  },
  {
    question: "Rest parameter syntax in function is:",
    options: [
      "function f(..args)",
      "function f(...args)",
      "function f(args...)",
      "function f(rest args)",
    ],
    answer: 1,
  },
  {
    question: "Which statement about modules is correct?",
    options: [
      "import/export are used for modular code",
      "Modules work only in CSS",
      "export is deprecated in JS",
      "import can only load JSON",
    ],
    answer: 0,
  },
  {
    question: "Which best describes event bubbling?",
    options: [
      "Event travels from parent to child only",
      "Event travels from target element upward to ancestors",
      "Event never leaves target",
      "Event only works in forms",
    ],
    answer: 1,
  },
];

const TOTAL_QUESTIONS = 70;
QUESTION_BANK.length = TOTAL_QUESTIONS;

const state = {
  questions: [],
  answers: [],
  currentIndex: 0,
  submitted: false,
  timerEnabled: true,
  timerSeconds: 1800,
  timerInterval: null,
};

const introCard = document.getElementById("introCard");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const startQuizBtn = document.getElementById("startQuizBtn");
const enableTimer = document.getElementById("enableTimer");
const timerMinutes = document.getElementById("timerMinutes");

const questionMeta = document.getElementById("questionMeta");
const timerChip = document.getElementById("timerChip");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const questionPanel = document.getElementById("questionPanel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

const scoreLine = document.getElementById("scoreLine");
const scoreBreakdown = document.getElementById("scoreBreakdown");
const reviewList = document.getElementById("reviewList");
const restartBtn = document.getElementById("restartBtn");

function shuffleQuestions(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(totalSeconds) {
  const min = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const sec = String(totalSeconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function startTimer() {
  if (!state.timerEnabled) {
    timerChip.textContent = "Timer Off";
    timerChip.classList.remove("danger");
    return;
  }

  timerChip.textContent = formatTime(state.timerSeconds);

  state.timerInterval = setInterval(() => {
    state.timerSeconds -= 1;
    timerChip.textContent = formatTime(Math.max(0, state.timerSeconds));

    if (state.timerSeconds <= 60) {
      timerChip.classList.add("danger");
    }

    if (state.timerSeconds <= 0) {
      clearInterval(state.timerInterval);
      handleSubmit();
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const selected = state.answers[state.currentIndex];

  questionMeta.textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}`;

  questionPanel.innerHTML = `
    <h3 class="question-title">${state.currentIndex + 1}. ${q.question}</h3>
    <div class="options">
      ${q.options
        .map((opt, idx) => {
          const isChecked = selected === idx ? "checked" : "";
          const selectedClass = selected === idx ? "selected" : "";
          const label = String.fromCharCode(65 + idx);
          return `
            <label class="option ${selectedClass}" data-opt-index="${idx}">
              <input type="radio" name="quizOption" value="${idx}" ${isChecked} />
              <span><strong>${label})</strong> ${opt}</span>
            </label>
          `;
        })
        .join("")}
    </div>
  `;

  Array.from(questionPanel.querySelectorAll(".option")).forEach((optionEl) => {
    optionEl.addEventListener("click", () => {
      const idx = Number(optionEl.dataset.optIndex);
      state.answers[state.currentIndex] = idx;
      renderQuestion();
      updateProgress();
    });
  });

  prevBtn.disabled = state.currentIndex === 0;
  nextBtn.disabled = state.currentIndex === state.questions.length - 1;
}

function updateProgress() {
  const answered = state.answers.filter((v) => v !== null).length;
  const percent = Math.round((answered / state.questions.length) * 100);
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${percent}% Complete (${answered}/${state.questions.length} answered)`;
}

function startQuiz() {
  state.questions = shuffleQuestions(QUESTION_BANK).slice(0, TOTAL_QUESTIONS);
  state.answers = new Array(state.questions.length).fill(null);
  state.currentIndex = 0;
  state.submitted = false;

  state.timerEnabled = enableTimer.checked;
  state.timerSeconds = Number(timerMinutes.value) * 60;

  introCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  resultCard.classList.add("hidden");

  timerChip.classList.remove("danger");

  renderQuestion();
  updateProgress();
  startTimer();
}

function goNext() {
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
  }
}

function goPrev() {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
  }
}

function buildReview() {
  reviewList.innerHTML = "";

  state.questions.forEach((q, idx) => {
    const chosen = state.answers[idx];
    const correct = q.answer;
    const isCorrect = chosen === correct;

    const item = document.createElement("article");
    item.className = `review-item ${isCorrect ? "correct" : "wrong"}`;

    const chosenText =
      chosen === null
        ? "Not answered"
        : `${String.fromCharCode(65 + chosen)}) ${q.options[chosen]}`;
    const correctText = `${String.fromCharCode(65 + correct)}) ${q.options[correct]}`;

    item.innerHTML = `
      <p class="review-q">Q${idx + 1}. ${q.question}</p>
      <p class="review-ans">Your Answer: ${chosenText}</p>
      <p class="review-ans">Correct Answer: ${correctText}</p>
    `;

    reviewList.appendChild(item);
  });
}

function handleSubmit() {
  if (state.submitted) return;

  state.submitted = true;
  stopTimer();

  const correctCount = state.questions.reduce((acc, q, idx) => {
    if (state.answers[idx] === q.answer) return acc + 1;
    return acc;
  }, 0);

  const wrongCount = state.questions.length - correctCount;
  const percentage = Math.round((correctCount / state.questions.length) * 100);

  scoreLine.textContent = `Your Score: ${correctCount}/${state.questions.length} (${percentage}%)`;
  scoreBreakdown.textContent = `Correct: ${correctCount} | Wrong: ${wrongCount}`;

  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  buildReview();
}

function restartQuiz() {
  stopTimer();
  introCard.classList.remove("hidden");
  quizCard.classList.add("hidden");
  resultCard.classList.add("hidden");
}

startQuizBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", goNext);
prevBtn.addEventListener("click", goPrev);
submitBtn.addEventListener("click", handleSubmit);
restartBtn.addEventListener("click", restartQuiz);
