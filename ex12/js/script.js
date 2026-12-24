const form = document.getElementById("calendar-form");
const dayInput = document.getElementById("day-input");
const monthInput = document.getElementById("month-input");
const yearInput = document.getElementById("year-input");

const displayYear = document.getElementById("display-year");
const displayMonth = document.getElementById("display-month");
const displayDay = document.getElementById("display-day");
const displayWeekday = document.getElementById("display-weekday");
const greetingText = document.getElementById("greeting-text");
const dateError = document.getElementById("date-error");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
});

function updateGreeting() {
    const currentHour = new Date().getHours();

    if (currentHour < 12) {
        greetingText.textContent = "Chào buổi sáng!";
    } else if (currentHour < 18) {
        greetingText.textContent = "Chào buổi chiều!";
    } else {
        greetingText.textContent = "Chào buổi tối!";
    }
}

function renderCalendar(day, month, year) {
    if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
        dateError.textContent = "Vui lòng nhập đầy đủ Ngày, Tháng và Năm hợp lệ!";
        dateError.hidden = false;
        return;
    }

    const date = new Date(year, month - 1, day);
    const isValidDate =
        !Number.isNaN(date.getTime()) &&
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;

    if (!isValidDate) {
        dateError.textContent = `Ngày ${day}/${month}/${year} không tồn tại trên lịch!`;
        dateError.hidden = false;
        return;
    }

    dateError.hidden = true;
    dateError.textContent = "";

    displayYear.textContent = String(year);
    displayMonth.textContent = `Tháng ${month}`;
    displayDay.textContent = String(day);
    displayWeekday.textContent = weekdayFormatter.format(date);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const day = Number.parseInt(dayInput.value, 10);
    const month = Number.parseInt(monthInput.value, 10);
    const year = Number.parseInt(yearInput.value, 10);

    renderCalendar(day, month, year);
    updateGreeting();
});

updateGreeting();
setInterval(updateGreeting, 60000);
renderCalendar(
    Number.parseInt(dayInput.value, 10),
    Number.parseInt(monthInput.value, 10),
    Number.parseInt(yearInput.value, 10)
);
