# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Giới thiệu bài tập

Bài thực hành số 15 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng ứng dụng **Máy tính bỏ túi (Calculator)** với màn hình LCD 2 dòng (`.man-hinh`, `.phep-tinh`, `.ket-qua`), bàn phím lưới `4 cột × 5 hàng` gồm đủ **20 nút** (hai nút ngoặc đơn `(` và `)` riêng biệt) và bộ phân tích biểu thức toán học an toàn bằng JavaScript (không dùng `eval`).

## Minh họa giao diện

![Giao diện Máy tính bỏ túi](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`main`, `section.man-hinh`, `role="group"`, `button[type="button"]`, `aria-live`, `meta description`, `<script defer>`).
- **CSS3:** CSS Grid `repeat(4, 1fr)` (20 phím 4×5), căn thẳng chữ số kết quả với `tabular-nums`, viền `:focus-visible`, hỗ trợ `prefers-reduced-motion`, responsive màn hình nhỏ và định dạng in ấn (`@media print`).
- **JavaScript (ES6+):**
  - Bộ phân tích cú pháp đệ quy (**Recursive-Descent Parser**) tính toán an toàn `+`, `−`, `×`, `÷`, `%`, dấu ngoặc `(` và `)` mà không sử dụng `eval()`.
  - Kiểm soát lỗi chia cho `0`, lỗi cú pháp và hỗ trợ nhập trực tiếp từ bàn phím máy tính.

## Cấu trúc thư mục

```text
ex15/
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
2. Mở trực tiếp `ex15/index.html` trên trình duyệt hoặc chạy qua HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex15/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
