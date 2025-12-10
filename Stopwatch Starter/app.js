let startTime = 0;
let elapsedTime = 0;
let timerInterval;

// Format time → mm:ss:milliseconds (class format)
function formatTime(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = ms % 1000;

  return (
    String(minutes).padStart(2, "0") +
    " : " +
    String(seconds).padStart(2, "0") +
    " : " +
    String(milliseconds).padStart(3, "0")
  );
}

function start() {
  if (timerInterval) return; // Prevent double start

  startTime = Date.now() - elapsedTime;

  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    document.getElementById("timer").textContent = formatTime(elapsedTime);
  }, 1); // update every millisecond
}

function stop() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function reset() {
  stop();
  elapsedTime = 0;
  document.getElementById("timer").textContent = "00 : 00 : 000";
}

// Hook up buttons
document.getElementById("start").addEventListener("click", start);
document.getElementById("stop").addEventListener("click", stop);
document.getElementById("reset").addEventListener("click", reset);
