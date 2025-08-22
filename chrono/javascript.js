const timerDisplay=document.getElementById("timer");
const startPauseBtn=document.getElementById("startPauseBtn");
const resetBtn=document.getElementById("resetBtn");

let startTime=0;
let elapsedTime=0;
let timerInterval;
let isRunning=false;

function startPauseTimer(){
    if(isRunning){
        clearInterval(timerInterval);
        startPauseBtn.textContent="Démarrer";
  } else {
    startTime=Date.now() -elapsedTime;
    timerInterval=setInterval(updateTime,10);
    startPauseBtn.texContent="Pause";
  }
  isRunning = !isRunning;
}

function resetTimer(){
    clearInterval(timerInterval);
    elapsedTime=0;
    timerDisplay.textContent = "00:00:00:000"
    startPauseBtn.textContent = "Démarrer";

}

function updateTime() {
    elapsedTime = Date.now() - startTime;

    let milliseconds = Math.floor((elapsedTime % 1000)); 
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let hours = Math.floor((elapsedTime / (1000 * 60 * 60)) % 24);

    timerDisplay.textContent =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}:` +
        `${String(milliseconds).padStart(3, "0")}`;
}




startPauseBtn.addEventListener("click", startPauseTimer);
resetBtn.addEventListener("click", resetTimer);