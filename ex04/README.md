# Bài 04: Đà Nẵng – Thành phố đáng sống

## Giới thiệu bài tập

Bài thực hành số 04 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang bài viết du lịch giới thiệu thành phố **Đà Nẵng** với tiêu đề chính kèm dòng phụ đề, ảnh banner toàn cảnh thành phố, tiêu đề phụ và nội dung giới thiệu Cầu Rồng – sông Hàn.

![Toàn cảnh Đà Nẵng](images/da-nang.jpg)


## Minh họa giao diện

![Giao diện Bài 04: Đà Nẵng – Thành phố đáng sống](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc bài viết ngữ nghĩa (`article`, `h1`, `span`, `h2`, `p`, `strong`, `img` với `decoding="async"`), bổ sung `meta description` và `aria-label`.
- **CSS3:** Định dạng khung bài viết, chữ cái lớn đầu đoạn (`::first-letter`), phân cấp kiểu chữ cân bằng (`text-wrap: balance`), responsive mobile (`@media (max-width: 600px)`) và hỗ trợ in ấn (`@media print`).

## Cấu trúc thư mục

```text
ex04/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── da-nang.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `ex04/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex04/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
