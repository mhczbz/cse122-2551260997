# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Giới thiệu bài tập

Bài thực hành số 26 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** bằng **Bootstrap 6 (6.0.0-alpha.2)** kết hợp xử lý xác thực và hiển thị thông báo kết quả bằng JavaScript.

## Công nghệ sử dụng

- **HTML5:** Cấu trúc biểu mẫu ngữ nghĩa với `data-bs-validate`, các trường nhập liệu `input`, `select`, `radio`, `checkbox`, `textarea` và vùng thông báo `role="alert"`.
- **Bootstrap 6.0.0-alpha.2 (CDN):**
  - Thẻ `.card.club-card.shadow-sm.mx-auto` giới hạn `max-width: 720px` với tiêu đề nền xanh lá `.bg-success.fg-contrast-success`.
  - Lưới biểu mẫu `form.row.g-5` với `md:col-6` / `col-12` và bố cục `.form-field`.
  - Điều khiển `.form-control` (áp dụng cho cả `<select>`), `.radio`, `.check`, nút `.btn-solid.theme-secondary` / `.btn-solid.theme-success` và thông báo `.alert.theme-success`.
- **JavaScript (`js/script.js`):** Chặn tải lại trang (`preventDefault`), kiểm tra hợp lệ bằng `checkValidity()`, hiển thị thông báo kết quả đăng ký và tự động ẩn khi bấm **Nhập lại**.

## Cấu trúc thư mục

```text
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Hướng dẫn chạy

Mở trực tiếp `ex26/index.html` trên trình duyệt (cần kết nối Internet để tải CDN Bootstrap 6), hoặc xem hướng dẫn cài đặt chung & thông tin tác giả tại [README gốc của repository](../README.md).

## Tính năng nổi bật

- Xác thực biểu mẫu HTML5 kết hợp `data-bs-validate` của Bootstrap 6.
- Hiển thị tóm tắt thông tin đăng ký (họ tên, mã SV, lớp, email, kỹ năng) trong vùng `aria-live="polite"`.
- Hỗ trợ trạng thái `:focus-visible`, bố cục di động và kiểu in ấn (`@media print`).

## Khả năng truy cập

- Tự động chuyển tiêu điểm (`focus()`) sang thông báo kết quả sau khi đăng ký thành công.
- Hỗ trợ điều hướng bàn phím đầy đủ với vòng viền `:focus-visible`.
