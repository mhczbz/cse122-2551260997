# Bài 07: Chương trình khuyến mãi dầu gội Double Rich

## Giới thiệu bài tập

Bài thực hành số 07 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế poster/trang thông tin **Chương trình khuyến mãi dầu gội Double Rich** (*"Tỏa sáng cùng Double Rich"*) với phần đầu trang, dải tiêu đề phụ và thân bài chia 2 cột ngăn cách trực quan.

![Dầu gội Double Rich](images/DoubleRich.jpg)


## Minh họa giao diện

![Giao diện Bài 07: Khuyến mãi dầu gội Double Rich](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa (`article`, `header`, `section`, `h1`, `h2`, `ul`, `li`, `strong`, `img` với `decoding="async"`), bổ sung `meta description` và `aria-label`.
- **CSS3:** Bố cục 2 cột có vạch ngăn (`.promo-body`, `.divider`), biến CSS (`:root`), `text-wrap: balance`, responsive `@media (max-width: 640px)` và định dạng in ấn (`@media print`).

## Cấu trúc thư mục

```text
ex07/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `ex07/index.html` bằng trình duyệt web, hoặc chạy máy chủ cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex07/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
