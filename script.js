const challenges = {
  beginner: {
    language: "HTML",
    code: `<div class="card">
  <h1>Welcome Developer</h1>
  <p>Learn HTML and build websites.</p>
  <button>Get Started</button>
</div>`
  },

  intermediate: {
    language: "CSS",
    code: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  padding: 30px;
  background: #121827;
  border-radius: 12px;
}`
  },

  advanced: {
    language: "JavaScript",
    code: `function calculateTotal(numbers) {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }

  return total;
}

const result = calculateTotal([10, 20, 30]);
console.log(result);`
  }
};

const level = document.getElementById("level");
const display = document.getElementById("code-display");
const input = document.getElementById("code-input");

const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const timerElement = document.getElementById("timer");
const mistakesElement = document.getElementById("mistakes");

const languageElement = document.getElementById("language");
const statusElement = document.getElementById("status");
const progressBar = document.getElementById("progress-bar");

const restartButton = document.getElementById("restart");
const resultBox = document.getElementById("result");

const finalWpm = document.getElementById("final-wpm");
const finalAccuracy = document.getElementById("final-accuracy");
const finalMistakes = document.getElementById("final-mistakes");

let currentCode = "";
let timeLeft = 60;
let timer = null;
let started = false;
let finished = false;

function loadChallenge() {
  const selectedLevel = level.value;
  const challenge = challenges[selectedLevel];

  currentCode = challenge.code;

  languageElement.innerText = challenge.language;

  display.innerHTML = "";

  currentCode.split("").forEach((char, index) => {
    const span = document.createElement("span");

    span.textContent = char;

    if (index === 0) {
      span.classList.add("current");
    }

    display.appendChild(span);
  });
}

function resetChallenge() {
  clearInterval(timer);
  timer = null;

  timeLeft = 60;
  started = false;
  finished = false;

  input.value = "";
  input.disabled = true;

  timerElement.innerText = 60;
  wpmElement.innerText = 0;
  accuracyElement.innerText = "100%";
  mistakesElement.innerText = 0;

  statusElement.innerText = "Click Start to begin";
  progressBar.style.width = "0%";

  resultBox.hidden = true;

  loadChallenge();
}

function startTest() {
  if (started || finished) return;

  started = true;

  statusElement.innerText = "Coding in progress...";

  timer = setInterval(() => {
    timeLeft--;

    timerElement.innerText = timeLeft;

    if (timeLeft <= 0) {
      endTest();
    }
  }, 1000);
}

function updateStats() {
  const typed = input.value;
  const spans = display.querySelectorAll("span");

  let correct = 0;
  let mistakes = 0;

  spans.forEach((span, index) => {
    const typedChar = typed[index];

    span.classList.remove(
      "correct",
      "incorrect",
      "current"
    );

    if (typedChar === undefined) {
      return;
    }

    if (typedChar === currentCode[index]) {
      span.classList.add("correct");
      correct++;
    } else {
      span.classList.add("incorrect");
      mistakes++;
    }
  });

  if (typed.length > currentCode.length) {
    mistakes += typed.length - currentCode.length;
  }

  if (typed.length < currentCode.length) {
    spans[typed.length].classList.add("current");
  }

  const accuracy = typed.length > 0
    ? Math.round((correct / typed.length) * 100)
    : 100;

  const elapsed = Math.max(60 - timeLeft, 1);

  const wpm = Math.round(
    (correct / 5) / (elapsed / 60)
  );

  wpmElement.innerText = wpm;
  accuracyElement.innerText = accuracy + "%";
  mistakesElement.innerText = mistakes;

  const progress = Math.min(
    (typed.length / currentCode.length) * 100,
    100
  );

  progressBar.style.width = progress + "%";

  if (typed.length >= currentCode.length) {
    endTest();
  }
}

function endTest() {
  if (finished) return;

  finished = true;

  clearInterval(timer);

  input.disabled = true;

  statusElement.innerText = "Challenge Completed!";

  finalWpm.innerText = wpmElement.innerText;
  finalAccuracy.innerText = accuracyElement.innerText;
  finalMistakes.innerText = mistakesElement.innerText;

  resultBox.hidden = false;
}

input.addEventListener("input", () => {
  if (!started && !finished && input.value.length > 0) {
    startTest();
  }

  updateStats();
});

restartButton.addEventListener("click", () => {
  if (!started && !finished) {
    input.disabled = false;
    input.focus();
    statusElement.innerText = "Start typing...";
  } else {
    resetChallenge();
    input.disabled = false;
    input.focus();
    statusElement.innerText = "Start typing...";
  }
});
level.addEventListener("change",()=>{
    resetChallenge();
});
resetChallenge();

