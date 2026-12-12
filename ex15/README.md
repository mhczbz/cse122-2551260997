# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Giới thiệu bài tập

Bài thực hành số 15 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng ứng dụng **Máy tính bỏ túi (Calculator)** với màn hình LCD 2 dòng (biểu thức đang nhập + kết quả cỡ lớn), bàn phím lưới `4 cột × 5 hàng` (nút `0` kéo dài 2 cột `grid-column: span 2`) và bộ phân tích biểu thức toán học an toàn bằng JavaScript (không dùng `eval`).

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`main`, `section`, `button[type="button"]`, `aria-live`).
- **CSS3:** Biến CSS (`:root`), CSS Grid `grid-template-columns: repeat(4, 1fr)`, `grid-column: span 2`, đổ bóng sâu `0 20px 50px rgba(0,0,0,0.5)` và responsive cho màn hình nhỏ.
- **JavaScript (ES6+):**
  - Bộ phân tích cú pháp đệ quy (**Recursive-Descent Parser**) tính toán an toàn `+`, `−`, `×`, `÷`, `%`, dấu ngoặc `( )` mà không sử dụng `eval()`.
  - Kiểm soát lỗi chia cho `0`, lỗi cú pháp và hỗ trợ nhập trực tiếp từ bàn phím máy tính.

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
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
