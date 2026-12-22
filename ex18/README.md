# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Giới thiệu bài tập

Bài thực hành số 18 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang bài báo ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** với bố cục 2 cột tỷ lệ `2fr : 1fr`, hiệu ứng chữ cái đầu rơi (**Drop Cap**) chỉ áp dụng cho đoạn văn đầu tiên và hộp chuyên đề `<aside>` **“Hương vị miền Nam”** chia danh sách 7 đặc sản thành 2 cột.

## Minh họa giao diện

![Giao diện Bài 18 – Bông điên điển & Danh sách ẩm thực 2 cột](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `main`, `article`, `figure`, `figcaption`, `aside` kèm `aria-label`, `ul`, `li`), bổ sung `meta description` và `loading="lazy" decoding="async"`.
- **CSS3:**
  - Tiêu đề 2 dòng cân bằng (`text-wrap: balance`) với `h1` (`30px`, `#e65100`) và `h1 span`.
  - Bố cục bài viết 2 cột bằng CSS Grid (`grid-template-columns: 2fr 1fr; gap: 24px`) trên `.cot-bai`.
  - Hiệu ứng **Drop Cap** đoạn đầu tiên `.cot-bai p:first-of-type::first-letter` (`48px`, `#e65100`).
  - Hộp `<aside>` viền `2px solid #2e7d32`, nền `#f4fbf4`, chia danh sách `<ul>` thành 2 cột bằng `columns: 2` kèm `break-inside: avoid` chống tách mục.
  - Hỗ trợ giao diện Responsive (`@media (max-width: 768px)`) và định dạng in ấn (`@media print`).

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── preview.png
```

## Hướng dẫn chạy

Mở trực tiếp `ex18/index.html` trên trình duyệt hoặc xem hướng dẫn cài đặt & thông tin tác giả đầy đủ tại [README gốc của repository](../README.md).
