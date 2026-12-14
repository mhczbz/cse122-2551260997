const registerForm = document.getElementById("register-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");

const feedbackFullName = document.getElementById("feedback-full-name");
const feedbackEmail = document.getElementById("feedback-email");
const feedbackPassword = document.getElementById("feedback-password");
const feedbackConfirmPassword = document.getElementById(
    "feedback-confirm-password"
);
const submitSuccess = document.getElementById("submit-success");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(inputEl, feedbackEl, errorMessage) {
    if (errorMessage) {
        inputEl.classList.remove("is-valid");
        inputEl.classList.add("is-invalid");
        inputEl.setAttribute("aria-invalid", "true");

        feedbackEl.classList.remove("is-valid");
        feedbackEl.classList.add("is-invalid");
        feedbackEl.textContent = `✗ ${errorMessage}`;
        return false;
    }

    inputEl.classList.remove("is-invalid");
    inputEl.classList.add("is-valid");
    inputEl.setAttribute("aria-invalid", "false");

    feedbackEl.classList.remove("is-invalid");
    feedbackEl.classList.add("is-valid");
    feedbackEl.textContent = "✓ Hợp lệ";
    return true;
}

function validateFullName() {
    const value = fullNameInput.value.trim();

    if (value.length === 0) {
        return setFieldState(
            fullNameInput,
            feedbackFullName,
            "Họ và tên không được để trống"
        );
    }

    if (value.length < 2) {
        return setFieldState(
            fullNameInput,
            feedbackFullName,
            "Họ và tên phải có ít nhất 2 ký tự"
        );
    }

    return setFieldState(fullNameInput, feedbackFullName, null);
}

function validateEmail() {
    const value = emailInput.value.trim();

    if (value.length === 0) {
        return setFieldState(
            emailInput,
            feedbackEmail,
            "Email không được để trống"
        );
    }

    if (!value.includes("@")) {
        return setFieldState(
            emailInput,
            feedbackEmail,
            "Email không hợp lệ (thiếu ký tự @)"
        );
    }

    const parts = value.split("@");
    const domain = parts[1] || "";

    if (domain.length === 0 || !domain.includes(".")) {
        return setFieldState(
            emailInput,
            feedbackEmail,
            "Email không hợp lệ (thiếu tên miền)"
        );
    }

    if (!EMAIL_REGEX.test(value)) {
        return setFieldState(
            emailInput,
            feedbackEmail,
            "Email không đúng định dạng chuẩn (ví dụ: an.nv@tlu.edu.vn)"
        );
    }

    return setFieldState(emailInput, feedbackEmail, null);
}

function validatePassword() {
    const value = passwordInput.value;

    if (value.length < 6) {
        return setFieldState(
            passwordInput,
            feedbackPassword,
            "Mật khẩu phải có ít nhất 6 ký tự"
        );
    }

    return setFieldState(passwordInput, feedbackPassword, null);
}

function validateConfirmPassword() {
    const confirmValue = confirmPasswordInput.value;
    const passwordValue = passwordInput.value;

    if (confirmValue.length === 0) {
        return setFieldState(
            confirmPasswordInput,
            feedbackConfirmPassword,
            "Vui lòng nhập lại mật khẩu xác nhận"
        );
    }

    if (confirmValue !== passwordValue) {
        return setFieldState(
            confirmPasswordInput,
            feedbackConfirmPassword,
            "Mật khẩu xác nhận không khớp với mật khẩu ở trên"
        );
    }

    return setFieldState(confirmPasswordInput, feedbackConfirmPassword, null);
}

const fields = [
    {
        input: fullNameInput,
        validate: validateFullName,
    },
    {
        input: emailInput,
        validate: validateEmail,
    },
    {
        input: passwordInput,
        validate: validatePassword,
        afterValidate: () => {
            if (
                confirmPasswordInput.value.length > 0 ||
                confirmPasswordInput.classList.contains("is-valid") ||
                confirmPasswordInput.classList.contains("is-invalid")
            ) {
                validateConfirmPassword();
            }
        },
    },
    {
        input: confirmPasswordInput,
        validate: validateConfirmPassword,
    },
];

fields.forEach(({ input, validate, afterValidate }) => {
    input.addEventListener("input", () => {
        submitSuccess.hidden = true;
        validate();
        if (afterValidate) {
            afterValidate();
        }
    });
});

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isFormValid = fields
        .map(({ validate }) => validate())
        .every(Boolean);

    if (isFormValid) {
        submitSuccess.textContent = `✓ Đăng ký tài khoản thành công cho ${fullNameInput.value.trim()}!`;
        submitSuccess.hidden = false;
    } else {
        submitSuccess.hidden = true;
    }
});
