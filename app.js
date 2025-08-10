const start = document.getElementById("start");
const stop  = document.getElementById("stop");
const reset = document.getElementById("reset");
const timer = document.getElementById("timer");

let timeLeft = 1500; // 25 min en segundos
let interval = null; 

const updateTimer = () => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

// Inicia el temporizador (no crea múltiples intervalos)
const startTimer = () => {
  if (interval !== null) return; 
  interval = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
      clearInterval(interval);
      interval = null;
      alert("Time's up!");
      timeLeft = 1500;
      updateTimer();
      start.disabled = false;
    }
  }, 1000);

  start.disabled = true; // evita pulsar varias veces
};

// Detiene el temporizador
const stopTimer = () => {
  if (interval === null) return;
  clearInterval(interval);
  interval = null;
  start.disabled = false;
};

// Reinicia
const resetTimer = () => {
  clearInterval(interval);
  interval = null;
  timeLeft = 1500;
  updateTimer();
  start.disabled = false;
};

start.addEventListener("click", startTimer);
stop.addEventListener("click", stopTimer);
reset.addEventListener("click", resetTimer);

updateTimer();
