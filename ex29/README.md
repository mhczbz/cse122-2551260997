# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Giới thiệu bài tập

Bài thực hành số 29 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế giao diện **Bảng kết quả học tập** gồm danh sách 5 sinh viên, huy hiệu trạng thái (`Đạt` / `Thi lại`) và thanh phân trang tương tác bằng **Bootstrap 6 (6.0.0-alpha.2)**.

## Công nghệ sử dụng

- **HTML5:** Bảng dữ liệu ngữ nghĩa (`table`, `thead[data-bs-theme="dark"]`, `th[scope="col"]`, `tbody`) và điều hướng phân trang `nav[aria-label]`.
- **Bootstrap 6.0.0-alpha.2 (CDN):**
  - `.table-responsive` tạo thanh cuộn ngang trên thiết bị di động (`375px`).
  - `.table.table-striped.table-hover.align-middle` kết hợp `<thead data-bs-theme="dark">`.
  - Huy hiệu `.badge.badge-lg.theme-primary`, `.badge.theme-success`, `.badge.theme-warning` và phân trang `.pagination.justify-content-center`.
- **JavaScript (`<script type="module">`):** Chuyển trạng thái `.active` và `aria-current="page"` khi bấm chọn trang `1`, `2`, `3` hoặc `Trước` / `Sau`.

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Hướng dẫn chạy

Mở trực tiếp `ex29/index.html` trên trình duyệt (cần kết nối Internet để tải CDN Bootstrap 6), hoặc xem hướng dẫn cài đặt chung & thông tin tác giả tại [README gốc của repository](../README.md).

## Tính năng nổi bật

- Bảng dữ liệu căn thẳng số liệu bằng `font-variant-numeric: tabular-nums`.
- Thanh phân trang tương tác đồng bộ `.active`, `aria-current="page"`, `aria-disabled` và `tabindex`.
- Hỗ trợ cuộn ngang trên di động với `.table-responsive` và ẩn thanh phân trang khi in.

## Khả năng truy cập

- Bổ sung `<caption class="visually-hidden">` mô tả bảng cho trình đọc màn hình.
- Đồng bộ `tabindex` và `aria-disabled` cho nút `Trước` / `Sau` khi ở trang đầu hoặc cuối.
