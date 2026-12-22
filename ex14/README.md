# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Giới thiệu bài tập

Bài thực hành số 14 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang chuyên đề giới thiệu **6 kỳ quan thiên nhiên Việt Nam** với dải tiêu đề xanh lá – chữ vàng nổi bật, đoạn dẫn nhập in nghiêng và lưới 6 thẻ kỳ quan được kết xuất động từ mảng đối tượng JavaScript.

## Minh họa giao diện

![Giao diện trang 6 Kỳ quan thiên nhiên Việt Nam](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc trang ngữ nghĩa (`header` cấp trang tách ngoài `main`, `section` kèm `aria-label`, `article`, `meta description`, `<script defer>`).
- **CSS3:** Lưới CSS Grid 3 cột (`repeat(3, 1fr)`), viền nhấn dưới chân ảnh `3px solid #2e7d32`, `object-fit: cover`, `text-wrap: balance`, responsive `768px` / `480px`, hỗ trợ `prefers-reduced-motion` và định dạng in ấn (`@media print`).
- **JavaScript (ES6+):** Tổ chức dữ liệu bằng mảng đối tượng (`wonders`), tách hàm `createWonderCard(item)` tái sử dụng và kết xuất DOM an toàn qua `DocumentFragment`.

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp `ex14/index.html` trên trình duyệt hoặc chạy qua HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex14/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
