# Bài 10: Biểu mẫu "Liên hệ với chúng tôi"

## Giới thiệu bài tập

Bài thực hành số 10 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng giao diện biểu mẫu **Liên hệ với chúng tôi** với phần đầu trang nổi bật, các trường nhập liệu chuẩn HTML5 Form, đánh dấu trường bắt buộc và nhóm nút thao tác gửi/nhập lại.


## Minh họa giao diện

![Giao diện Bài 10: Biểu mẫu 'Liên hệ với chúng tôi'](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa và điều khiển biểu mẫu (`main`, `header`, `form`, `label`, `input` kèm `autocomplete`, `select`, `textarea`, `button`), bổ sung `meta description` và `aria-required`.
- **CSS3:** Căn giữa khung biểu mẫu bằng Flexbox, chia hàng 2 cột bằng CSS Grid, `resize: vertical` cho `textarea`, viền `:focus-visible`, hỗ trợ `prefers-reduced-motion` và định dạng in ấn (`@media print`).

## Cấu trúc thư mục

```text
ex10/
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
2. Mở trực tiếp tệp `ex10/index.html` bằng trình duyệt web, hoặc chạy máy chủ cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex10/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
