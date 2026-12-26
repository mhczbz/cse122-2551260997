# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

## Giới thiệu bài tập

Bài thực hành số 27 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang **Danh lam thắng cảnh** kết hợp 3 thành phần tương tác của **Bootstrap 6 (6.0.0-alpha.2)**: lưới thẻ **Card** (`Hang Sơn Đoòng`, `Đồng bằng sông Cửu Long`, `Động Phong Nha`), hộp thoại **Dialog** (`<dialog>`) hiển thị thông tin chi tiết động và khối câu hỏi thường gặp **Accordion** dựng trên thẻ `<details name="ac">`.

## Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa (`main`, `section`, `article`, `<details>`, `<summary>`, `<dialog>`).
- **Bootstrap 6.0.0-alpha.2 (CDN):**
  - Lưới thẻ `.row.g-7` với cột đáp ứng `sm:col-6 lg:col-4`, ảnh `.card-img-top` cao `175px` (`object-fit: cover`), nút `.btn-solid.theme-danger.mt-auto.w-100`.
  - Accordion `.accordion.theme-primary` sử dụng `<details class="accordion-item" name="ac">` tự động đóng/mở loại trừ nhau không cần JavaScript.
  - Component Dialog (`<dialog class="dialog" id="md">`) lắng nghe sự kiện `show.bs.dialog` để cập nhật tiêu đề và nội dung từ `data-title` / `data-info`.

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Hướng dẫn chạy

Mở trực tiếp `ex27/index.html` trên trình duyệt (cần kết nối Internet để tải CDN Bootstrap 6), hoặc xem hướng dẫn cài đặt chung & thông tin tác giả tại [README gốc của repository](../README.md).

## Tính năng nổi bật

- Lưới 3 thẻ danh lam thắng cảnh đáp ứng theo breakpoint `sm:col-6 lg:col-4`.
- Hộp thoại `<dialog>` nạp nội dung động từ `data-title` và `data-info`.
- Accordion thuần HTML `<details name="ac">` hỗ trợ bàn phím và `prefers-reduced-motion`.

## Khả năng truy cập

- Sử dụng tiêu đề `<h1>` duy nhất và liên kết `aria-labelledby` / `aria-describedby` cho `<dialog>`.
- Tôn trọng tùy chọn giảm chuyển động (`prefers-reduced-motion`).
