# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu bài tập

Bài thực hành số 23 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng **Thư viện ảnh — Hiệu ứng Hover** gồm 6 danh thắng Việt Nam (`Vịnh Hạ Long`, `Hang Sơn Đoòng`, `Thác Bản Giốc`, `Fansipan`, `Đồng bằng sông Cửu Long`, `Động Phong Nha`) trên lưới 3 cột, cắt tràn khung bằng `overflow: hidden`, phóng to mượt mà khi rê chuột (`.o-anh:hover img { transform: scale(1.12); }`) và lớp phủ tên địa danh `.lop-phu` bằng `position: absolute` + `linear-gradient`.

## Minh họa giao diện

![Giao diện Bài 23 – Thư viện ảnh nghệ thuật Hover Zoom](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `main[aria-labelledby]`, `figure.o-anh`, `figcaption.lop-phu`), tối ưu `loading="lazy" decoding="async"` và hỗ trợ `tabindex="0"` cho bàn phím.
- **CSS3:** CSS Grid 3 cột (`repeat(3, 1fr)`), `object-fit: cover`, hiệu ứng phóng to `transform: scale(1.12)` (`will-change: transform`, `cursor: zoom-in`, `isolation: isolate`), lớp phủ `linear-gradient`, Responsive (`960px` / `768px` / `480px`), `@media print`, `prefers-reduced-motion` và Dark Mode (có viền mảnh tách thẻ trên nền tối).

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

1. Mở trực tiếp `ex23/index.html` trên trình duyệt (hỗ trợ cả hiệu ứng Hover chuột lẫn bàn phím `:focus-visible`), hoặc xem hướng dẫn chung & thông tin tác giả tại [README gốc của repository](../README.md).
