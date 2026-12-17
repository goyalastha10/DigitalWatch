
let hour = document.querySelector(".hour");
let minutes = document.querySelector(".minutes");
let seconds = document.querySelector(".seconds");

let day = document.querySelector(".day span");
let date = document.querySelector(".date span");

let start = document.querySelector(".start");
let stop = document.querySelector(".stop");
let restart = document.querySelector(".restart");

function showTime() {
    let now = new Date();

    hour.innerText = String(now.getHours()).padStart(2, "0");
    minutes.innerText = String(now.getMinutes()).padStart(2, "0");
    seconds.innerText = String(now.getSeconds()).padStart(2, "0");

    day.innerText = now.toLocaleDateString("en-US", {weekday: "long"});
    date.innerText = now.getDate() + "/" + (now.getMonth()+1) + "/" + now.getFullYear();
}

let timer;

function startWatch() {
    if (timer) return;

    showTime();
    timer = setInterval(showTime, 1000);
}

function stopWatch() {
    clearInterval(timer);
    timer = null;
}

function restartWatch() {
    stopWatch();
    showTime();
    timer = setInterval(showTime, 1000);
}

// Automatic start
startWatch();

start.addEventListener("click", startWatch);
stop.addEventListener("click", stopWatch);
restart.addEventListener("click", restartWatch);
