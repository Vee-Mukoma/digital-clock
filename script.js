const time = document.getElementById("time");
const date = document.getElementById("date");

const now = new Date();
const hours = now.getHours();
const minutes = now.getMinutes();
const seconds = now.getSeconds();

time.textContent = hours + ":" + minutes + ":" + seconds;