const time = document.getElementById("time");
const date = document.getElementById("date");
const formatBtn = document.getElementById("format-btn");

let use24Hour = true;

function updateClock(){
    const now = new Date();

    let hourNumber = now.getHours();
    let suffix = "";

    if(!use24Hour) {
        suffix = hourNumber < 12 ? "AM" : "PM";
        hourNumber = hourNumber % 12;
        if (hourNumber === 0) {
            hourNumber = 12;
        }
    }

    const hours = String(hourNumber).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    time.textContent = hours + ":" + minutes + ":" + seconds + (use24Hour ? "" : " " + suffix);

    date.textContent = now.toDateString();
}

formatBtn.addEventListener("click", function(){
    use24Hour = !use24Hour;
    formatBtn.textContent = use24Hour? "Switch to 12-hour time" : "Switch to 24-hour time";
    updateClock();
})


updateClock();
setInterval(updateClock, 1000);