let timer = null;
let remaining = 30;
let running = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const secondsInput = document.getElementById("seconds");

// Format seconds → MM:SS
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// Update UI
function updateDisplay() {
  display.textContent = formatTime(remaining);
}

// Start timer
startBtn.onclick = () => {
  if (running) return;

  remaining = parseInt(secondsInput.value);
  updateDisplay();

  running = true;

  timer = setInterval(() => {
    remaining--;
    updateDisplay();

    if (remaining <= 0) {
      clearInterval(timer);
      running = false;
      alert("Time's up!");
    }
  }, 1000);
};

// Pause timer
pauseBtn.onclick = () => {
  clearInterval(timer);
  running = false;
};

// Reset timer
resetBtn.onclick = () => {
  clearInterval(timer);
  running = false;
  remaining = parseInt(secondsInput.value);
  updateDisplay();
};

// Init
updateDisplay();
