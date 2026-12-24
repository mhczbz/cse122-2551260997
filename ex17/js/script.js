const registerForm = document.getElementById("register-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");

const feedbackFullName = document.getElementById("feedback-full-name");
const feedbackEmail = document.getElementById("feedback-email");
const feedbackPassword = document.getElementById("feedback-password");
const feedbackConfirmPassword = document.getElementById("feedback-confirm-password");
const submitSuccess = document.getElementById("submit-success");

function showError(input, feedback, message) {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    feedback.classList.remove("is-valid");
    feedback.classList.add("is-invalid");
    feedback.textContent = "✗ " + message;
    return false;
}

function showSuccess(input, feedback) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    input.setAttribute("aria-invalid", "false");
    feedback.classList.remove("is-invalid");
    feedback.classList.add("is-valid");
    feedback.textContent = "✓ Hợp lệ";
    return true;
}

function validateFullName() {
    const value = fullNameInput.value.trim();

    if (value === "") {
        return showError(fullNameInput, feedbackFullName, "Họ và tên không được để trống");
    }
    if (value.length < 2) {
        return showError(fullNameInput, feedbackFullName, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return showSuccess(fullNameInput, feedbackFullName);
}

function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (value === "") {
        return showError(emailInput, feedbackEmail, "Email không được để trống");
    }
    if (!emailPattern.test(value)) {
        return showError(emailInput, feedbackEmail, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
    }
    return showSuccess(emailInput, feedbackEmail);
}

function validatePassword() {
    const value = passwordInput.value;

    if (value.length < 6) {
        return showError(passwordInput, feedbackPassword, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return showSuccess(passwordInput, feedbackPassword);
}

function validateConfirmPassword() {
    const confirmValue = confirmPasswordInput.value;
    const passwordValue = passwordInput.value;

    if (confirmValue === "") {
        return showError(confirmPasswordInput, feedbackConfirmPassword, "Vui lòng nhập lại mật khẩu xác nhận");
    }
    if (confirmValue !== passwordValue) {
        return showError(confirmPasswordInput, feedbackConfirmPassword, "Mật khẩu xác nhận không khớp");
    }
    return showSuccess(confirmPasswordInput, feedbackConfirmPassword);
}

fullNameInput.addEventListener("input", validateFullName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", function () {
    validatePassword();
    if (confirmPasswordInput.value !== "") {
        validateConfirmPassword();
    }
});
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const isNameOk = validateFullName();
    const isEmailOk = validateEmail();
    const isPasswordOk = validatePassword();
    const isConfirmOk = validateConfirmPassword();

    if (isNameOk && isEmailOk && isPasswordOk && isConfirmOk) {
        submitSuccess.textContent = "✓ Đăng ký tài khoản thành công cho " + fullNameInput.value.trim() + "!";
        submitSuccess.hidden = false;
    } else {
        submitSuccess.hidden = true;
    }
});
