const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

if (form && ketQua) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const hoTen = document.getElementById("hoTen").value.trim();
        const maSv = document.getElementById("maSv").value.trim();
        const email = document.getElementById("email").value.trim();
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
