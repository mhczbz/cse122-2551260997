function getGreeting(hours) {
  if (hours < 12) {
    return "Chào buổi sáng!";
  } else if (hours < 18) {
    return "Chào buổi chiều!";
  } else {
    return "Chào buổi tối!";
  }
}

function setDigits(tensId, onesId, value) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;

  document.getElementById(tensId).src = "images/0" + tens + ".gif";
  document.getElementById(onesId).src = "images/0" + ones + ".gif";
}

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  setDigits("hour-tens", "hour-ones", hours);
  setDigits("min-tens", "min-ones", minutes);
  setDigits("sec-tens", "sec-ones", seconds);

  document.getElementById("clock-greeting").textContent = getGreeting(hours);
}

updateClock();
setInterval(updateClock, 1000);
