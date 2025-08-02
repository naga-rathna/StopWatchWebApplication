let minTag = document.getElementById("min");
let secTag = document.getElementById("sec");
let mSecTag = document.getElementById("m-sec");
let startTag = document.getElementById("start-btn");
let pauseTag = document.getElementById("pause-btn");
let resetTag = document.getElementById("reset-btn");

let min = 0;
let sec = 0;
let msec = 0;
let flag = true;

minTag.textContent = "00";
secTag.textContent = "00";
mSecTag.textContent = "00";

function timer() {
  msec = msec + 10;
  if (msec == 1000) {
    sec = sec + 1;
    msec = 0;

    if (sec == 60) {
      min = min + 1;
      sec = 0;
    }
  }

  if (msec / 10 < 10) mSecTag.textContent = "0" + msec / 10;
  else mSecTag.textContent = msec / 10;
  if (sec < 10) secTag.textContent = "0" + sec;
  else secTag.textContent = sec;
  if (min < 10) minTag.textContent = "0" + min;
  else minTag.textContent = min;
}

let interval;
startTag.addEventListener("click", function () {
  if (flag) {
    interval = setInterval(timer, 10);
    flag = false;
  }
});
pauseTag.addEventListener("click", function () {
  if (!flag) {
    clearInterval(interval);
    flag = true;
  }
});
resetTag.addEventListener("click", function () {
  min = 0;
  sec = 0;
  msec = 0;

  minTag.textContent = "00";
  secTag.textContent = "00";
  mSecTag.textContent = "00";
});
