# Bài 03: Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới

## Giới thiệu bài tập

Bài thực hành số 03 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang bài viết giới thiệu danh thắng **Vịnh Hạ Long** với bố cục tạp chí (khung sapo nổi bật, chữ cái đầu đoạn lớn *Drop Cap* bằng `::first-letter`, ảnh minh họa `float: right` và giao diện đáp ứng trên thiết bị di động).

![Minh họa Vịnh Hạ Long](images/vinh-ha-long.jpg)


## Minh họa giao diện

![Giao diện Bài 03: Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa (`article`, `h1`, `p`, `img` khai báo rõ `width`/`height` và `decoding="async"` chống lệch bố cục CLS), bổ sung `meta description` và `aria-label`.
- **CSS3:**
  - Biến CSS (`:root` Custom Properties) quản lý bảng màu biển – trời (`#0b3d5c`, `#7ec8e3`, `#0a5c8a`).
  - Hiệu ứng nền chuyển sắc `linear-gradient`, đổ bóng `box-shadow`, `text-wrap: balance` và pseudo-element `::first-letter` tạo Drop Cap.
  - Thiết kế đáp ứng (**Responsive Design**) với `@media (max-width: 600px)` và định dạng in ấn (`@media print`).

## Cấu trúc thư mục

```text
ex03/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── vinh-ha-long.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `ex03/index.html` trên trình duyệt, hoặc khởi chạy máy chủ cục bộ:
   ```bash
   python -m http.server 8000
   ```
   Sau đó truy cập `http://localhost:8000/ex03/` trên trình duyệt (hoặc dùng tiện ích **Live Server** của VS Code).

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
