const toggleBtn = document.getElementById("theme-toggle");
const statusText = document.getElementById("status-text");

const updateThemeUI = (isDark) => {
    document.body.classList.toggle("toi", isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    statusText.textContent = isDark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
};

toggleBtn.addEventListener("click", () => {
    const nextIsDark = !document.body.classList.contains("toi");
    updateThemeUI(nextIsDark);
});

updateThemeUI(document.body.classList.contains("toi"));
