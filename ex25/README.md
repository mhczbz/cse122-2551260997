# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 5)

## Giới thiệu bài tập

Bài thực hành số 25 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang chủ du lịch **CSE.TLU Travel** đáp ứng đa thiết bị bằng **Bootstrap 5.3**, bao gồm thanh điều hướng thu gọn (Responsive Navbar), khối mở đầu (Hero Banner), danh sách 3 địa danh trên hệ thống lưới 12 cột và chân trang (Footer).

![Vịnh Hạ Long](images/1-vinh-ha-long.jpg)


## Minh họa giao diện

![Giao diện Bài 25: CSE.TLU Travel (Bootstrap 5)](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc trang ngữ nghĩa (`nav`, `main`, `section`, `footer`).
- **Bootstrap 5.3 (CDN):**
  - Thanh điều hướng `.navbar.navbar-expand-lg.navbar-dark.bg-primary` kèm `.navbar-toggler` cho thiết bị di động.
  - Khối Hero Banner căn giữa với nút kêu gọi hành động `.btn.btn-primary`.
  - Hệ thống lưới 12 cột `.row.g-4` chia 3 cột `.col-md-4` chứa thành phần `.card.shadow-sm`.
- **CSS3 (`css/style.css`):** Tùy chỉnh nền trang, khung Hero Banner và kiểu chữ tiêu đề/nội dung thẻ địa danh.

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

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `ex25/index.html` trên trình duyệt web (cần có kết nối Internet để tải CDN Bootstrap 5.3), hoặc chạy máy chủ cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex25/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
