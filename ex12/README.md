# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu bài tập

Bài thực hành số 12 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng ứng dụng mô phỏng **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu Ngày – Tháng – Năm bằng JavaScript, tự động tính chính xác thứ trong tuần và hiển thị lời chào theo giờ hệ thống.

## Minh họa giao diện

![Giao diện Ứng dụng In lịch tờ](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`main`, `section`, `form`, `label`, `input[type="number"]` kèm `inputmode="numeric"`, `aria-live`, `meta description`, `<script defer>`).
- **CSS3:** Biến CSS (`:root`), căn thẳng chữ số với `tabular-nums`, chế độ tối `@media (prefers-color-scheme: dark)`, `:focus-visible`, responsive `@media (max-width: 440px)` và định dạng in tờ lịch (`@media print`).
- **JavaScript (ES6+):**
  - Khởi tạo và kiểm tra ngày hợp lệ với `new Date(year, monthIndex, day)`.
  - Định dạng thứ tiếng Việt chuẩn bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
  - Lời chào tự động theo giờ thực tế `new Date().getHours()` và làm mới định kỳ mỗi phút (`setInterval`).
  - Xử lý sự kiện `submit` và chặn tải lại trang bằng `event.preventDefault()`.

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp `ex12/index.html` trên trình duyệt hoặc chạy qua HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex12/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
