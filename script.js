let centiseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;
let isRunning = false;
const display = document.querySelector(".display");
function updateTime() {
  centiseconds++;
  if (centiseconds === 100) {
    centiseconds = 0;
    seconds++;
  }
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  display.innerText = formatTime(hours, minutes, seconds, centiseconds);
}
function formatTime(h, m, s, c) {
  return (
    String(h).padStart(2, "0") +
    ":" +
    String(m).padStart(2, "0") +
    ":" +
    String(s).padStart(2, "0") +
    ":" +
    String(c).padStart(2, "0")
  );
}
function start() {
  if (isRunning) return;
  isRunning = true;
  timer = setInterval(updateTime, 10);
}
function stop() {
  clearInterval(timer);
  isRunning = false;
}
function reset() {
  clearInterval(timer);
  isRunning = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  centiseconds = 0;
  display.innerText = "00:00:00:00";
}
