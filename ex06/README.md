# Bài 06: Các món ngon Hà Nội

## Giới thiệu bài tập

Bài thực hành số 06 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang giới thiệu **Các món ngon Hà Nội** kết hợp hình ảnh minh họa và bảng dữ liệu danh sách 8 món ăn đặc sản truyền thống.

![Các món ngon Hà Nội](images/Bat.gif)


## Minh họa giao diện

![Giao diện Bài 06: Các món ngon Hà Nội](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Bảng dữ liệu chuẩn ngữ nghĩa (`table`, `thead`, `tbody`, `tr`, `th scope="col"`, `td`) kết hợp `main`, `h1`, `img` (`decoding="async"`) và `meta description`.
- **CSS3:** Bố cục 2 cột responsive, gộp đường viền bảng (`border-collapse`), căn thẳng số thứ tự bằng `tabular-nums`, tô màu xen kẽ (`nth-child`), hiệu ứng hover mượt và định dạng in ấn (`@media print`).

## Cấu trúc thư mục

```text
ex06/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Bat.gif
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `ex06/index.html` trên trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex06/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
