const time = document.getElementById("time");
const date = document.getElementById("date");

function updateClock(){
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    time.textContent = hours + ":" + minutes + ":" + seconds;

    date.textContent = now.toDateString();
}


updateClock();
setInterval(updateClock, 1000);