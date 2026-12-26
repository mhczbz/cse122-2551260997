# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Giới thiệu bài tập

Bài thực hành số 30 (bài tổng hợp cuối khóa) học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế giao diện **Bảng điều khiển quản trị — CSE.TLU Admin** toàn màn hình với thanh bên cố định (`230px`), hàng 4 thẻ chỉ số thống kê KPI kèm thanh tiến độ và khối **Tiến độ theo chương** bằng **Bootstrap 6 (6.0.0-alpha.2)**.

## Công nghệ sử dụng

- **HTML5:** Cấu trúc bố cục ngữ nghĩa (`aside`, `main`, `section`, `ul.nav`, `ul.list-group`, `role="progressbar"`).
- **Bootstrap 6.0.0-alpha.2 (CDN):**
  - Khung toàn màn hình `.container-fluid.px-0 > .row.g-0.min-vh-100`.
  - Sidebar tối `.sidebar.bg-inverse.fg-white.p-5` (`width: 230px`) và vùng nội dung co giãn `main.col.p-7`.
  - 4 thẻ KPI `.row.g-5 > .md:col-3` với thanh tiến độ cao `6px` (`--bs-progress-height: 6px`) và bảng màu `.theme-primary`, `.theme-success`, `.theme-warning`, `.theme-danger`.
  - Danh sách phẳng `.list-group.list-group-flush` kèm huy hiệu tiến độ `.badge.theme-*`.

## Cấu trúc thư mục

```text
ex30/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Hướng dẫn chạy

Mở trực tiếp `ex30/index.html` trên trình duyệt (cần kết nối Internet để tải CDN Bootstrap 6), hoặc xem hướng dẫn cài đặt chung & thông tin tác giả tại [README gốc của repository](../README.md).

## Tính năng nổi bật

- Bố cục Admin Dashboard toàn màn hình gồm thanh bên cố định (`230px`) và vùng nội dung chính.
- 4 thẻ KPI kèm thanh tiến độ bo tròn (`progress-bar`) và danh sách tiến độ theo từng chương.
- Tối ưu hiển thị di động, trạng thái `:focus-visible`, `prefers-reduced-motion` và chế độ in.

## Khả năng truy cập

- Phân tách rõ vùng điều hướng `<aside aria-label>` và vùng nội dung `<main aria-label>`.
- Đảm bảo độ tương phản cao cho vòng viền `:focus-visible` trên thanh bên tối màu.
