const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

if (form && ketQua) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const hoTenInput = document.getElementById("hoTen");
        const maSvInput = document.getElementById("maSv");
        const emailInput = document.getElementById("email");

        hoTenInput.value = hoTenInput.value.trim();
        maSvInput.value = maSvInput.value.trim();
        emailInput.value = emailInput.value.trim();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const hoTen = hoTenInput.value;
        const maSv = maSvInput.value;
        const email = emailInput.value;
        const lop = document.getElementById("lop").value;
        const kyNangEl = form.querySelector('input[name="kn"]:checked');
        const kyNang = kyNangEl ? kyNangEl.value : "";

        ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}, ${email}) | Kỹ năng: ${kyNang}`;
        ketQua.classList.remove("d-none");
        ketQua.focus();
    });

    form.addEventListener("reset", function () {
        ketQua.classList.add("d-none");
        ketQua.textContent = "";
    });
}
