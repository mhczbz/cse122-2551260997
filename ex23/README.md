# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu bài tập

Bài thực hành số 23 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng **Thư viện ảnh — Hiệu ứng Hover** gồm 6 danh thắng Việt Nam trên lưới 3 cột, cắt tràn khung bằng `overflow: hidden`, phóng to mượt mà khi rê chuột (`.o-anh:hover img { transform: scale(1.12); }`) và lớp phủ tên địa danh `.lop-phu` bằng `position: absolute` + `linear-gradient`.

## Minh họa giao diện

![Giao diện Bài 23 – Thư viện ảnh nghệ thuật Hover Zoom](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `main`, `figure.o-anh`, `figcaption.lop-phu`).
- **CSS3:** CSS Grid 3 cột (`repeat(3, 1fr)`), `object-fit: cover`, hiệu ứng phóng to `transform: scale(1.12)`, lớp phủ `linear-gradient`, Responsive (`768px` / `480px`), `prefers-reduced-motion` và Dark Mode.

## Cấu trúc thư mục

```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg ... 6-phong-nha.jpg
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Mở trực tiếp `ex23/index.html` trên trình duyệt hoặc chạy `python -m http.server 8000` rồi truy cập `http://localhost:8000/ex23/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
