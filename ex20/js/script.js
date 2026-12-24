// Lấy các phần tử DOM cần thao tác
const demoImage = document.getElementById("demo-image");
const effectStatus = document.getElementById("effect-status");
const buttons = document.querySelectorAll(".effect-btn");

// Áp dụng hiệu ứng lên ảnh, cập nhật nhãn trạng thái và tô sáng nút đang chọn
function applyEffect(effectName, labelText) {
    // Gán lại class để gỡ hiệu ứng cũ và bật hiệu ứng mới
    demoImage.className = "demo-image fx-" + effectName;
    effectStatus.textContent = "Hiệu ứng: " + labelText;

    // Cập nhật trạng thái active cho nút tương ứng
    buttons.forEach(function (btn) {
        const isCurrent = btn.dataset.effect === effectName;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
    });
}

// Gắn sự kiện click cho từng nút hiệu ứng
buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const effectName = btn.dataset.effect;
        const labelText = btn.textContent.trim();
        applyEffect(effectName, labelText);
    });
});

// Khởi tạo hiệu ứng mặc định khi tải trang
applyEffect("gray", "Gray");
