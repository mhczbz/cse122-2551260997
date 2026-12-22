# Bài 09: Hồ sơ cá nhân (CV) – Nguyễn Văn An

## Giới thiệu bài tập

Bài thực hành số 09 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế thẻ **Hồ sơ cá nhân (CV)** hiện đại theo bố cục 2 cột: cột trái hiển thị ảnh đại diện chữ viết tắt, họ tên, chức danh và thông tin liên hệ; cột phải trình bày giới thiệu bản thân, thẻ chip kỹ năng, học vấn và các liên kết mạng xã hội.


## Minh họa giao diện

![Giao diện Bài 09: Hồ sơ cá nhân (CV) – Nguyễn Văn An](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa (`article`, `aside`, `section`, `footer`, `nav`, `h1`, `h2`, `ul`, `li`, `a`), bổ sung `meta description` và `aria-label` cho các vùng nội dung.
- **CSS3:** Bố cục 2 cột responsive (CSS Grid), hỗ trợ Dark Mode (`prefers-color-scheme: dark`), viền `:focus-visible`, huy hiệu kỹ năng dạng chip (`.chip`) và định dạng in CV (`@media print`).

## Cấu trúc thư mục

```text
ex09/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `ex09/index.html` bằng trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex09/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
