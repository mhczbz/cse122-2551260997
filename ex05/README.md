# Bài 05: Công ty Hoa tươi Nhân Ái

## Giới thiệu bài tập

Bài thực hành số 05 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang giới thiệu **Công ty Hoa tươi Nhân Ái** với bố cục 2 cột gồm hình ảnh minh họa và các danh sách thông tin giới thiệu, liên hệ cùng dòng bản quyền.

![Hoa tươi Nhân Ái](images/Rose.gif)


## Minh họa giao diện

![Giao diện Bài 05: Công ty Hoa tươi Nhân Ái](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa (`main`, `header`, `section`, `footer`, `h1`, `h2`, `ul`, `li`, `img` với `decoding="async"`), bổ sung `meta description` và `aria-label`.
- **CSS3:** Bố cục 2 cột (`.two-col-layout`), biến CSS (`:root`), tùy biến ký hiệu danh sách (`list-style-type` vuông `.list-square` và tròn `.list-circle`), `text-wrap: balance`, responsive `@media (max-width: 640px)` và định dạng in ấn (`@media print`).

## Cấu trúc thư mục

```text
ex05/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Rose.gif
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `ex05/index.html` trên trình duyệt web, hoặc chạy qua máy chủ cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex05/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
