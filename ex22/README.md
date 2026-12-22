# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Giới thiệu bài tập

Bài thực hành số 22 học phần **Nền tảng Phát triển Web (CSE122)** — minh họa kỹ thuật **Dark / Light Theme** hiện đại bằng biến CSS (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`) trong `:root` và `body.toi`, kết hợp nút gạt `.cong-gat` (`64px × 32px`) điều khiển bằng JavaScript cùng hiệu ứng chuyển màu mượt `transition`.

## Minh họa giao diện

![Giao diện Bài 22 – Chuyển đổi chế độ Sáng / Tối](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header.thanh-dau`, `button.cong-gat` kèm `aria-label` và `aria-pressed`, `main`, `article`, `footer`, `aria-live="polite"`, `meta description`, `<script defer>`).
- **CSS3:** Hệ thống 5 biến màu chuẩn đặc tả (`--nen`, `--chu`, `--the`, `--vien`, `--nhan` ở `:root` và `body.toi`), viền `:focus-visible`, hiệu ứng `transition` mượt, hỗ trợ `prefers-reduced-motion` và `@media print` tự động chuyển về nền sáng độ tương phản cao khi in.
- **JavaScript (ES6+):** Thêm/bỏ class `.toi` trên `<body>`, đồng bộ `data-theme`, `aria-checked`, `title` gợi ý động trên nút gạt, dòng trạng thái giao diện và lưu tuỳ chọn chế độ vào `localStorage`.

## Cấu trúc thư mục

```text
ex22/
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

1. Mở trực tiếp `ex22/index.html` trên trình duyệt hoặc xem hướng dẫn cài đặt chung & thông tin tác giả tại [README gốc của repository](../README.md).
