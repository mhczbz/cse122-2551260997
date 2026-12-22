# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Giới thiệu bài tập

Bài thực hành số 17 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng biểu mẫu **Đăng ký tài khoản** kèm cơ chế kiểm tra dữ liệu phía trình duyệt (**Client-side Validation**) theo thời gian thực khi người dùng gõ (`input` event) và khi bấm nút gửi (`submit` event), hiển thị phản hồi trực quan bằng viền xanh `#16a34a` (nền `#f0fdf4`) / viền đỏ `#dc2626` (nền `#fef2f2`).

## Minh họa giao diện

![Giao diện Biểu mẫu Đăng ký – Trạng thái hợp lệ và báo lỗi](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Biểu mẫu ngữ nghĩa (`main`, `form[novalidate]`, `header`, `label`, `input` kèm `autocomplete`, `aria-describedby`, `aria-live`, `meta description`, `<script defer>`).
- **CSS3:** Tông nền kem cam `#fff7ed`, viền thẻ `#fed7aa`, trạng thái hợp lệ/lỗi trực quan, hiệu ứng `:focus` / `:focus-visible`, hỗ trợ `prefers-reduced-motion`, responsive màn hình nhỏ và định dạng in ấn (`@media print`).
- **JavaScript (ES6+):**
  - Tổ chức cấu hình trường bằng mảng đối tượng kết hợp `forEach`, `map`, `every` gọn gàng.
  - Kiểm tra Họ và tên tối thiểu 2 ký tự.
  - Kiểm tra Email chuẩn bằng Biểu thức chính quy (`EMAIL_REGEX`) kèm phân loại lỗi chi tiết (rỗng, thiếu `@`, thiếu tên miền, sai định dạng).
  - Kiểm tra độ dài Mật khẩu (`>= 6` ký tự) và tự động đối chiếu khớp chính xác với ô Xác nhận mật khẩu.

## Cấu trúc thư mục

```text
ex17/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp `ex17/index.html` trên trình duyệt hoặc chạy qua HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex17/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
