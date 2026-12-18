# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## Giới thiệu bài tập

Bài thực hành số 19 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”** với bố cục 2 cột ảnh trái – chữ phải (`300px 1fr`), tiêu đề vàng đồng đổ bóng kép (`text-shadow`), khung nội dung viền nét đứt màu cam (`2px dashed #E07B00`) và tô nổi bật từ khóa địa danh.

## Minh họa giao diện

![Giao diện Bài 19 – Mũi Né – Huyền bí và quyến rũ](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`main`, `article`, `figure`, `section`, `h1`, `strong`).
- **CSS3:**
  - Bố cục 2 cột bằng CSS Grid (`grid-template-columns: 300px 1fr; gap: 24px`).
  - Ảnh đồi cát bo góc `8px` kết hợp đổ bóng `box-shadow`.
  - Tiêu đề màu vàng đồng `#C9A227`, cỡ `28px`, đổ bóng kép nổi khối `text-shadow`.
  - Khung nội dung viền nét đứt `2px dashed #E07B00`, bo góc `8px` và từ khóa nổi bật (`Phan Thiết`, `Hòn Rơm`).
  - Hỗ trợ giao diện Responsive (`900px` / `720px`), `prefers-reduced-motion`, `@media print` và chế độ tối `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── muine.jpg
    └── preview.png
```

## Hướng dẫn chạy

Mở trực tiếp `ex19/index.html` trên trình duyệt (hỗ trợ Responsive `<= 720px` và Dark Mode) hoặc xem hướng dẫn cài đặt & thông tin tác giả tại [README gốc của repository](../README.md).
