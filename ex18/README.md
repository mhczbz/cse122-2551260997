# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Giới thiệu bài tập

Bài thực hành số 18 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang bài báo ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** với bố cục 2 cột tỷ lệ `2fr : 1fr`, hiệu ứng chữ cái đầu rơi (**Drop Cap**) chỉ áp dụng cho đoạn văn đầu tiên và hộp chuyên đề `<aside>` **“Hương vị miền Nam”** chia danh sách 7 đặc sản thành 2 cột.

## Minh họa giao diện

![Giao diện Bài 18 – Bông điên điển & Danh sách ẩm thực 2 cột](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `main`, `article`, `figure`, `aside`, `ul`, `li`).
- **CSS3:**
  - Tiêu đề 2 dòng với `h1` (`30px`, `#e65100`) và `h1 span` (`display: block; font-size: 0.6em; font-weight: 400`).
  - Bố cục bài viết 2 cột bằng CSS Grid (`grid-template-columns: 2fr 1fr; gap: 24px`) trên `.cot-bai`.
  - Hiệu ứng **Drop Cap** đoạn đầu tiên `.cot-bai p:first-of-type::first-letter` (`3rem`, `#e65100`).
  - Hộp `<aside>` viền `2px solid #2e7d32`, nền `#f4fbf4`, chia danh sách `<ul>` thành 2 cột bằng `columns: 2`.
  - Hỗ trợ giao diện Responsive (`max-width: 640px`) và chế độ tối `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── preview.png
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp `ex18/index.html` trên trình duyệt hoặc chạy qua HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex18/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
