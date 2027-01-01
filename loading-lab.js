const fill = document.querySelector("#progress-fill");
const number = document.querySelector("#progress-number");
const track = document.querySelector("#progress-track");
const label = document.querySelector("#progress-label");
const status = document.querySelector("#status");
const startButton = document.querySelector("#start-button");
const resetButton = document.querySelector("#reset-button");

const updates = [
  "Negotiating with the loading circle…",
  "Asking the server to believe in itself…",
  "Downloading more patience…",
  "Almost done. The definition of almost is under review.",
  "Optimizing the optimization process…",
  "A tiny progress committee has been formed.",
  "99.7% reached. The final 0.3% has gone for tea.",
  "Still working. Please admire the progress bar."
];

let progress = 0;
let timer = null;
let updateIndex = 0;

function renderProgress() {
  const shown = progress.toFixed(1);
  fill.style.width = shown + "%";
  number.textContent = shown + "%";
  track.setAttribute("aria-valuenow", shown);
}

function tick() {
  // The progress slows dramatically and deliberately never reaches 100%.
  const remaining = 99.7 - progress;
  const increment = Math.max(0.08, remaining * 0.075);
  progress = Math.min(99.7, progress + increment);
  renderProgress();

  if (progress >= 99.7) {
    clearInterval(timer);
    timer = null;
    startButton.textContent = "Resume the almost";
    label.textContent = "Waiting for final approval";
    status.textContent = "99.7% complete. The last 0.3% is currently unavailable.";
    return;
  }

  if (Math.random() < 0.42) {
    status.textContent = updates[updateIndex % updates.length];
    updateIndex += 1;
  }
  label.textContent = progress < 30 ? "Warming up the excuses" : progress < 70 ? "Making suspicious progress" : "Preparing the final delay";
}

function start() {
  if (timer !== null) return;
  if (progress >= 99.7) {
    status.textContent = "The final 0.3% is on an extended lunch break.";
    return;
  }
  timer = window.setInterval(tick, 420);
  startButton.textContent = "Pause simulation";
  status.textContent = "Progress has been authorized by absolutely nobody.";
}

function pause() {
  if (timer === null) return;
  clearInterval(timer);
  timer = null;
  startButton.textContent = "Resume loading";
  status.textContent = "Paused. The task is enjoying a little rest.";
}

function reset() {
  if (timer !== null) clearInterval(timer);
  timer = null;
  progress = 0;
  updateIndex = 0;
  renderProgress();
  label.textContent = "Preparing excuses";
  status.textContent = "Reset complete. Nothing has been accomplished again.";
  startButton.textContent = "Start loading";
}

startButton.addEventListener("click", () => timer === null ? start() : pause());
resetButton.addEventListener("click", reset);
renderProgress();
