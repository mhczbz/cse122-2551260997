const toggleBtn = document.getElementById("theme-toggle");
const statusText = document.getElementById("status-text");

function updateTheme(isDark) {
    document.body.classList.toggle("toi", isDark);

    if (isDark) {
        statusText.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
    } else {
        statusText.textContent = "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }

    localStorage.setItem("theme", isDark ? "dark" : "light");
}

toggleBtn.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("toi");
    updateTheme(isDark);
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
    updateTheme(false);
} else {
    updateTheme(true);
}
