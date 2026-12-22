# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 5)

## Giới thiệu bài tập

Bài thực hành số 25 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang chủ du lịch **CSE.TLU Travel** đáp ứng đa thiết bị bằng **Bootstrap 5.3**, bao gồm thanh điều hướng thu gọn (Responsive Navbar), khối mở đầu (Hero Banner), danh sách 3 địa danh nổi bật (`Vịnh Hạ Long`, `Thác Bản Giốc`, `Đỉnh Fansipan`) trên hệ thống lưới 12 cột và chân trang (Footer).

![Vịnh Hạ Long](images/1-vinh-ha-long.jpg)


## Minh họa giao diện

![Giao diện Bài 25: CSE.TLU Travel (Bootstrap 5)](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc trang ngữ nghĩa (`nav` kèm `aria-label`, `main`, `section`, `article`, phân cấp tiêu đề chuẩn `h1 → h2.h5`, `footer`), tối ưu `loading="lazy" decoding="async"` và `aria-label` cho từng nút địa danh.
- **Bootstrap 5.3 (CDN):**
  - Thanh điều hướng `.navbar.navbar-expand-lg.navbar-dark.bg-primary` gồm 3 mục (`Trang chủ`, `Điểm đến`, `Liên hệ`) kèm `.navbar-toggler`.
  - Khối Hero Banner `.p-4.mb-4.bg-white.rounded-3.shadow-sm` với tiêu đề `h1.display-6.fw-bold`.
  - Hệ thống lưới 12 cột `.row.g-4` chia 3 cột `.col-md-4` chứa `.card.h-100.shadow-sm` (`Vịnh Hạ Long`, `Thác Bản Giốc`, `Đỉnh Fansipan`).
- **CSS3 (`css/style.css`):** Tùy chỉnh chiều cao ảnh thẻ (`180px`, `160px` trên di động), cuộn mượt `scroll-behavior: smooth` kèm `scroll-margin-top`, hiệu ứng đổ bóng & viền `:hover`, `:focus-visible`, `prefers-reduced-motion` và `@media print` (ẩn `.navbar-toggler`, `.btn` & tránh ngắt thẻ khi in).

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Hướng dẫn chạy

Mở trực tiếp `ex25/index.html` trên trình duyệt (cần kết nối Internet để tải CDN Bootstrap 5.3), hoặc xem hướng dẫn cài đặt chung & thông tin tác giả tại [README gốc của repository](../README.md).
