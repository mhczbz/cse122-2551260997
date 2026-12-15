# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu bài tập

Bài thực hành số 21 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng bố cục cổng thông tin 4 vùng (`banner`, `menu`, `main`, `qc`) bằng `grid-template-areas` thay thế hoàn toàn `<frameset>` lỗi thời, kèm quy tắc `@media` tự động gộp về 1 cột trên thiết bị di động.

## Minh họa giao diện

![Giao diện Bài 21 – Cổng thông tin 4 vùng CSS Grid Areas](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `nav`, `main`, `aside`, `section`).
- **CSS3:** `grid-template-areas: "banner banner banner" "menu main qc"`, menu chuyển sắc đỏ `#C62828 → #8E0000`, Responsive `@media (max-width: 768px)` và Dark Mode `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```text
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    ├── Qcao02.gif
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Mở trực tiếp `ex21/index.html` trên trình duyệt hoặc chạy `python -m http.server 8000` rồi truy cập `http://localhost:8000/ex21/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
