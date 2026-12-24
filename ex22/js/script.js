const toggleBtn = document.getElementById("theme-toggle");
const statusText = document.getElementById("status-text");

function updateTheme(isDark) {
    document.body.classList.toggle("toi", isDark);
    toggleBtn.setAttribute("aria-pressed", String(isDark));

    if (isDark) {
        statusText.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
    } else {
        statusText.textContent = "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }

    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {
        // Ignore storage errors in restricted environments
    }
}

toggleBtn.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("toi");
    updateTheme(isDark);
});

let savedTheme = null;
try {
    savedTheme = localStorage.getItem("theme");
} catch (e) {
    savedTheme = null;
}
if (savedTheme === "light") {
    updateTheme(false);
} else {
    updateTheme(true);
}
