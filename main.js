
let [hours, minutes, seconds] = [0, 0, 0];
let timer = null;

function updateDisplay() {
  document.getElementById('display').textContent =
    [hours, minutes, seconds].map(v => String(v).padStart(2, '0')).join(':');
}

function tick() {
    seconds++;
    if (seconds >= 60) {
        seconds = 0;
        minutes++;

        if (minutes >= 60) {
            minutes = 0;
            hours++;
        }
    }
    updateDisplay();
}
document.getElementById('start').onclick = () => {
    if(timer !== null)return;
    timer =setInterval(tick, 1000);
};

document.getElementById('stop').onclick =() => {
   if(timer!== null){
    clearInterval(timer);
    timer =null;
    }
};
document.getElementById('reset').onclick = () => {
    if (timer !== null){
        clearInterval(timer);
        timer = null;
    }
   [hours, minutes, seconds] = [0, 0, 0];
    updateDisplay();
};
updateDisplay();