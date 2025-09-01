let mining = false;
let timerInterval, progressInterval;
let secondsLeft = 24 * 60 * 60; // 24 jam
let balance = 0;

const timerDisplay = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const percentDisplay = document.getElementById("percent");
const balanceDisplay = document.getElementById("balance");

document.getElementById("startBtn").addEventListener("click", () => {
  if (mining) return;
  mining = true;
  timerInterval = setInterval(updateTimer, 1000);
  progressInterval = setInterval(updateMining, 1000);
});

document.getElementById("stopBtn").addEventListener("click", () => {
  mining = false;
  clearInterval(timerInterval);
  clearInterval(progressInterval);
});

document.getElementById("withdrawBtn").addEventListener("click", () => {
  alert("Withdraw berhasil! Saldo direset.");
  balance = 0;
  balanceDisplay.textContent = balance.toFixed(5);
});

function updateTimer() {
  if (secondsLeft <= 0) {
    clearInterval(timerInterval);
    clearInterval(progressInterval);
    return;
  }
  secondsLeft--;
  let h = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  let m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  let s = String(secondsLeft % 60).padStart(2, "0");
  timerDisplay.textContent = `${h}:${m}:${s}`;
}

function updateMining() {
  balance += 0.00001;
  balanceDisplay.textContent = balance.toFixed(5);

  let progress = ((24 * 60 * 60 - secondsLeft) / (24 * 60 * 60)) * 100;
  progressBar.style.width = `${progress}%`;
  percentDisplay.textContent = progress.toFixed(1) + "%";
}
