# Bài 02: Quảng cáo tour du lịch "Hành trình Trung Hoa"

## Mô tả dự án

Bài thực hành số 02 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế giao diện banner bài viết quảng cáo tour du lịch *"Hành trình Trung Hoa"* (`"Bất đáo Trường Thành phi hảo hán"...`) bằng **HTML5** và **CSS3**.

Các kỹ thuật áp dụng trong bài:

- Sử dụng thẻ ngữ nghĩa HTML5 (`article`, `h1`, `p`, `img` kèm `width`/`height` và `decoding="async"` chống lệch bố cục CLS), bổ sung `meta description` và `aria-label`.
- Quản lý bảng màu và đổ bóng bằng **CSS Custom Properties (`:root` variables)**.
- Nền chuyển sắc tuyến tính `linear-gradient(160deg, #c9a227, #a8861b)`, đổ bóng khung (`box-shadow`), cân bằng dòng tiêu đề (`text-wrap: balance`) và hỗ trợ in ấn (`@media print`).
- Bố cục ảnh nổi bên phải văn bản (`float: right`) và tự động chuyển sang 1 cột trên thiết bị di động (`@media (max-width: 600px)`).

## Cấu trúc thư mục

```text
ex02/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── greatwall.jpg
```

## Hướng dẫn cài đặt & sử dụng

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997/ex02
   ```
2. Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox) hoặc chạy qua tiện ích **Live Server** trên VS Code để xem giao diện.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997

## Minh họa giao diện

![Giao diện Bài 02: Quảng cáo tour 'Hành trình Trung Hoa'](images/preview.png)
