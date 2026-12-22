# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu bài tập

Bài thực hành số 20 học phần **Nền tảng Phát triển Web (CSE122)** — nâng cấp bài tập hiệu ứng ảnh từ IE Filter cũ sang chuẩn **CSS3 Filter, Transform và SVG Filter** hiện đại với 13 nút hiệu ứng tương tác trực tiếp (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`).

## Minh họa giao diện

![Giao diện Bài 20 – Phòng thí nghiệm hiệu ứng ảnh](images/preview.png)

## Công nghệ sử dụng

- **HTML5 & SVG:** Khung trưng bày `.khung-anh` (`aria-label`), trạng thái `#effect-status` (`aria-live="polite"`), nhóm điều khiển `.thanh-nut` (`role="group"`) gồm 13 nút hiệu ứng, bộ lọc `<svg><filter id="song">` (`feTurbulence` + `feDisplacementMap`), `meta description` và `<script src="js/script.js" defer>`.
- **CSS3:**
  - Chữ nghệ thuật **“Special For You”** ánh kim chuyển sắc bằng `linear-gradient` và `background-clip: text`.
  - Đủ 13 hiệu ứng `filter` (`grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`, `url(#song)`) và `transform` (`scaleX(-1)`, `scaleY(-1)`) với `transition` mượt, mặc định chọn `Gray`.
  - Hỗ trợ `:focus-visible`, `user-select: none` trên nút bấm, `prefers-reduced-motion`, `@media print` và Responsive (`@media (max-width: 480px)`).
- **JavaScript (ES6+):** Event Delegation trên `.thanh-nut`, cập nhật trạng thái active màu xanh `#0d6efd`, nhãn trạng thái hiệu ứng đang bật (`#effect-status`), thuộc tính `aria-pressed` và điều hướng bàn phím (`Arrow`, `Home`, `End`).

## Cấu trúc thư mục

```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── hoahong.gif
    └── preview.png
```

## Hướng dẫn chạy

Mở trực tiếp `ex20/index.html` trên trình duyệt hoặc xem hướng dẫn cài đặt chung & thông tin tác giả tại [README gốc của repository](../README.md).
