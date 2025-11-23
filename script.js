const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const centiseconds = Math.floor((ms % 1000) / 10);

  return (
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0") +
    "." +
    String(centiseconds).padStart(2, "0")
  );
}

function updateDisplay() {
  const diff = Date.now() - startTime;
  display.textContent = formatTime(elapsedTime + diff);
}

startBtn.addEventListener("click", () => {
  if (isRunning) return;
  isRunning = true;

  startTime = Date.now();
  timerInterval = setInterval(updateDisplay, 10);

  startBtn.disabled = true;
  pauseBtn.disabled = false;
});

pauseBtn.addEventListener("click", () => {
  if (!isRunning) return;
  isRunning = false;

  clearInterval(timerInterval);
  elapsedTime += Date.now() - startTime;

  startBtn.disabled = false;
  pauseBtn.disabled = true;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  isRunning = false;

  startTime = 0;
  elapsedTime = 0;
  display.textContent = "00:00.00";

  startBtn.disabled = false;
  pauseBtn.disabled = true;
});
