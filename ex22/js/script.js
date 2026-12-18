const toggleBtn = document.getElementById("theme-toggle");
const statusText = document.getElementById("status-text");
const STORAGE_KEY = "cse122-ex22-theme";

/** Persist theme choice ("dark" | "light") in localStorage safely. */
const saveTheme = (isDark) => {
    try {
        localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
        // Ignore storage errors in restricted environments
    }
};

/** Read previously saved theme choice from localStorage safely. */
const loadSavedTheme = () => {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
};

/**
 * Sync body .toi class, document data-theme attribute, switch ARIA state, and status label.
 * @param {boolean} isDark
 */
const updateThemeUI = (isDark) => {
    document.body.classList.toggle("toi", isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    toggleBtn.setAttribute("aria-checked", String(isDark));
    toggleBtn.title = isDark ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối";
    statusText.textContent = isDark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
};

toggleBtn.addEventListener("click", () => {
    const nextIsDark = !document.body.classList.contains("toi");
    updateThemeUI(nextIsDark);
    saveTheme(nextIsDark);
});

const savedTheme = loadSavedTheme();
const initialIsDark =
    savedTheme !== null
        ? savedTheme === "dark"
        : document.body.classList.contains("toi");
updateThemeUI(initialIsDark);
