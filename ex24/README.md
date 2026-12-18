# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Giới thiệu bài tập

Bài thực hành số 24 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế **Bảng giá khoá học** 3 gói (`Starter` 0 đ, `Pro` 499 k/tháng kèm Bootstrap 6, `Team` 1.2 tr/tháng) hoàn toàn bằng CSS thuần (không dùng Bootstrap), nổi bật gói giữa `.plan.hot` bằng viền `#4f46e5`, `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.

## Minh họa giao diện

![Giao diện Bài 24 – Bảng giá khoá học 3 gói](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `main[aria-labelledby]`, `article.plan`, `ul.plan-features`), bổ sung `aria-label` chi tiết cho từng nút CTA.
- **CSS3 thuần:** Lưới 3 cột `repeat(3, 1fr)`, Flexbox dọc trong mỗi thẻ với `flex: 1` giữ 3 nút thẳng hàng ở đáy, căn thẳng chữ số giá bằng `font-variant-numeric: tabular-nums`, hiệu ứng `:hover` / `:active` / `:focus-visible`, Responsive (`960px` / `768px`), `@media print`, `prefers-reduced-motion` và Dark Mode.

## Cấu trúc thư mục

```text
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Mở trực tiếp `ex24/index.html` trên trình duyệt (đã cập nhật mục **Bootstrap 6** theo đề mới ngày 10/12/2026 và hỗ trợ breakpoint `960px` / `768px`), hoặc xem hướng dẫn chung & thông tin tác giả tại [README gốc của repository](../README.md).
