# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Giới thiệu bài tập

Bài thực hành số 24 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế **Bảng giá khoá học** 3 gói (`Starter`, `Pro`, `Team`) hoàn toàn bằng CSS thuần (không dùng Bootstrap), nổi bật gói giữa `.plan.hot` bằng viền `#4f46e5`, `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.

## Minh họa giao diện

![Giao diện Bài 24 – Bảng giá khoá học 3 gói](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `main`, `article.plan`, `ul.plan-features`).
- **CSS3 thuần:** Lưới 3 cột `repeat(3, 1fr)`, Flexbox dọc trong mỗi thẻ với `flex: 1` giữ 3 nút thẳng hàng ở đáy, Responsive `max-width: 768px` gộp về 1 cột và bỏ `translateY`, hỗ trợ `prefers-reduced-motion` và Dark Mode.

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

1. Mở trực tiếp `ex24/index.html` trên trình duyệt hoặc chạy `python -m http.server 8000` rồi truy cập `http://localhost:8000/ex24/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
