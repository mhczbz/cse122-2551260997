# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu bài tập

Bài thực hành số 21 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng bố cục cổng thông tin 4 vùng (`banner`, `menu`, `main`, `qc`) bằng `grid-template-areas` thay thế hoàn toàn `<frameset>` lỗi thời, kèm quy tắc `@media` tự động gộp về 1 cột trên thiết bị di động.

## Minh họa giao diện

![Giao diện Bài 21 – Cổng thông tin 4 vùng CSS Grid Areas](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `nav` kèm `aria-label`, `main#html`, `aside`, `section`), bổ sung `meta description`, `aria-current="page"` và `loading="lazy" decoding="async"`.
- **CSS3:** `grid-template-areas: "banner banner banner" "menu main qc"`, menu chuyển sắc đỏ `#C62828 → #8E0000`, Responsive (`@media (max-width: 768px)`), `:focus-visible`, `prefers-reduced-motion` và `@media print`.
- **4 vùng bố cục:** `banner` (tiêu đề & logo), `menu` (điều hướng dọc 200px, viền nhấn mục đang chọn & tương phản `:focus-visible` trên cả nền tối), `main` (nội dung bài tập, chống tràn chữ `overflow-wrap: break-word`), `qc` (cột quảng cáo phải).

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

1. Mở trực tiếp `ex21/index.html` trên trình duyệt (hỗ trợ breakpoint `960px` cho tablet và `768px` xếp chồng 1 cột theo thứ tự `banner → menu → main → qc` trên di động), hoặc xem hướng dẫn chung & thông tin tác giả tại [README gốc của repository](../README.md).
