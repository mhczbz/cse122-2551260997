# Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)

## Giới thiệu bài tập

Bài thực hành số 13 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng **đồng hồ điện tử LED 7 thanh thời gian thực** hiển thị định dạng `hh:mm:ss` bằng bộ ảnh `00.gif` → `09.gif` và dấu hai chấm nhấp nháy `haicham.gif`, kết hợp lời chào tự động theo giờ hệ thống.

## Minh họa giao diện

![Giao diện Đồng hồ số điện tử](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`main`, `section` kèm `aria-label`, `img`, `aria-live`, `meta description`, `<script defer>`).
- **CSS3:** Khung đồng hồ nền đen `#000000`, `user-select: none` chống bôi đen nhầm chữ số, hiệu ứng nhấp nháy `@keyframes` tôn trọng `prefers-reduced-motion`, bố cục Flexbox, responsive `@media (max-width: 480px)` và định dạng in ấn (`@media print`).
- **JavaScript (ES6+):**
  - Sử dụng Arrow Functions hiện đại để tách chữ số hàng chục `Math.floor(n / 10)` và hàng đơn vị `n % 10`, gán ảnh `images/00.gif`…`images/09.gif`.
  - Cập nhật thời gian thực mỗi giây với `setInterval(updateClock, 1000)`.
  - Tự động hiển thị lời chào theo buổi (`"Chào buổi sáng!"`, `"Chào buổi chiều!"`, `"Chào buổi tối!"`) dựa trên `new Date().getHours()`.

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    ├── haicham.gif
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp `ex13/index.html` trên trình duyệt hoặc chạy qua HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex13/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
