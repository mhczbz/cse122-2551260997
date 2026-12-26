# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Giới thiệu bài tập

Bài thực hành số 28 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang giới thiệu hành trình du lịch **Khám phá điểm đến** kết hợp **Carousel** (trình chiếu 3 danh thắng: `Vịnh Hạ Long`, `Hang Sơn Đoòng`, `Thác Bản Giốc`) và **Nav Pills / Tab Content** (chuyển đổi 3 tab: `Giới thiệu`, `Lịch trình`, `Chi phí`) bằng **Bootstrap 6 (6.0.0-alpha.2)**.

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`main`, `ul[role="tablist"]`, `button[role="tab"]`, `div[role="tabpanel"]`).
- **Bootstrap 6.0.0-alpha.2 (CDN):**
  - Carousel `.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"`, hộp chú thích dựng bằng tiện ích định vị `.position-absolute.bottom-0.start-50.translate-middle-x`, và thanh điều khiển `.carousel-overlay-controls`.
  - Nav Pills `.nav.nav-pills` căn giữa bằng `.d-flex.justify-content-center.mt-9` kết hợp `.tab-content` và `.tab-pane`.

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Hướng dẫn chạy

Mở trực tiếp `ex28/index.html` trên trình duyệt (cần kết nối Internet để tải CDN Bootstrap 6), hoặc xem hướng dẫn cài đặt chung & thông tin tác giả tại [README gốc của repository](../README.md).

## Tính năng nổi bật

- Carousel tự động chuyển ảnh kèm chú thích nền mờ (`backdrop-filter`) và nhãn ARIA tiếng Việt.
- Chuyển đổi nội dung mượt mà giữa 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí**.
- Tự động điều chỉnh chiều cao ảnh và đệm chú thích trên màn hình di động (`<= 576px`).

## Khả năng truy cập

- Khai báo `aria-roledescription="carousel"` cùng nhãn mô tả chi tiết cho từng slide.
- Tắt hiệu ứng chuyển tab khi người dùng bật `prefers-reduced-motion`.
