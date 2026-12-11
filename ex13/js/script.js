const hourTens = document.getElementById("hour-tens");
const hourOnes = document.getElementById("hour-ones");
const minTens = document.getElementById("min-tens");
const minOnes = document.getElementById("min-ones");
const secTens = document.getElementById("sec-tens");
const secOnes = document.getElementById("sec-ones");
const clockGreeting = document.getElementById("clock-greeting");

function digitImagePath(digit) {
    return `images/0${digit}.gif`;
}

function setDigitPair(tensEl, onesEl, value) {
    const tens = Math.floor(value / 10);
    const ones = value % 10;

    tensEl.src = digitImagePath(tens);
    tensEl.alt = String(tens);
    onesEl.src = digitImagePath(ones);
    onesEl.alt = String(ones);
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setDigitPair(hourTens, hourOnes, hours);
    setDigitPair(minTens, minOnes, minutes);
    setDigitPair(secTens, secOnes, seconds);

    if (hours < 12) {
        clockGreeting.textContent = "Chào buổi sáng";
    } else if (hours < 18) {
        clockGreeting.textContent = "Chào buổi chiều";
    } else {
        clockGreeting.textContent = "Chào buổi tối";
    }
}

updateClock();
setInterval(updateClock, 1000);
