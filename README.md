# Bài tập thực hành Nền tảng Phát triển Web (CSE122)

## Mô tả dự án

Repository lưu trữ toàn bộ bài tập thực hành môn **Nền tảng Phát triển Web (CSE122)** — Trường Đại học Thủy lợi (TLU), bao gồm 30 bài thực hành HTML5, CSS3, Responsive Layout, Lập trình tương tác JavaScript, Bootstrap 5 và Bootstrap 6.

## Công nghệ sử dụng

- **HTML5** (Semantic HTML, Tables, Forms, Figure/Figcaption, Dialog, Details/Summary, ARIA Accessibility)
- **CSS3** (CSS Variables, Flexbox, CSS Grid, Float Layout, Pseudo-elements, Responsive `@media` queries)
- **JavaScript (ES6+)** (DOM Manipulation, Event Handling, `Intl.DateTimeFormat`, `setInterval`, Safe Expression Parser, Client-side Form Validation)
- **Bootstrap 5.3 & Bootstrap 6 (6.0.0-alpha.2)** (Responsive Grid, Navbar, Forms, Cards, Dialog, Accordion, Carousel, Tabs, Tables, Pagination, Admin Dashboard)

## Cấu trúc thư mục

Mỗi bài tập trong repository (`ex01`–`ex30`) được tổ chức trong một thư mục riêng theo chuẩn `exNN/`:

```text
cse122-2551260997/
├── .gitignore
├── package.json
├── README.md
├── ex01/               # Bài 01: Định dạng văn bản thơ "Bốn mùa"
├── ex02/               # Bài 02: Quảng cáo tour du lịch "Hành trình Trung Hoa"
├── ex03/               # Bài 03: Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới
├── ex04/               # Bài 04: Đà Nẵng – Thành phố đáng sống
├── ex05/               # Bài 05: Công ty Hoa tươi Nhân Ái
├── ex06/               # Bài 06: Các món ngon Hà Nội
├── ex07/               # Bài 07: Chương trình khuyến mãi dầu gội Double Rich
├── ex08/               # Bài 08: Trang tin chuyên mục "Ai? Cái gì? Ở đâu?"
├── ex09/               # Bài 09: Hồ sơ cá nhân (CV) – Nguyễn Văn An
├── ex10/               # Bài 10: Biểu mẫu "Liên hệ với chúng tôi"
├── ex11/               # Bài 11: Thư viện ảnh danh thắng Việt Nam
├── ex12/               # Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
├── ex13/               # Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)
├── ex14/               # Bài 14: Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"
├── ex15/               # Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
├── ex16/               # Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)
├── ex17/               # Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
├── ex18/               # Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột
├── ex19/               # Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"
├── ex20/               # Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter
├── ex21/               # Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas
├── ex22/               # Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
├── ex23/               # Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom
├── ex24/               # Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)
├── ex25/               # Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 5)
├── ex26/               # Bài 26: Form đăng ký CLB Lập trình Web (Bootstrap 6)
├── ex27/               # Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)
├── ex28/               # Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)
├── ex29/               # Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)
└── ex30/               # Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)
```

Trong mỗi thư mục bài tập:

- `index.html`: Trang HTML chính của bài.
- `css/style.css`: Tệp định dạng CSS riêng của bài.
- `js/script.js`: Tệp mã nguồn JavaScript (đối với các bài tương tác JS).
- `images/`: Thư mục chứa hình ảnh và ảnh chụp giao diện (`preview.png`) của bài.
- `README.md`: Tài liệu giới thiệu, ảnh minh họa giao diện, cấu trúc và hướng dẫn chạy của từng bài.

### Minh họa nhanh một số bài tương tác JavaScript

| Bài 15 – Máy tính bỏ túi | Bài 16 – To-do List | Bài 17 – Form Validation |
| :---: | :---: | :---: |
| ![Bài 15](ex15/images/preview.png) | ![Bài 16](ex16/images/preview.png) | ![Bài 17](ex17/images/preview.png) |

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `exNN/index.html` (ví dụ `ex12/index.html`, `ex17/index.html`) bằng trình duyệt web, dùng **Live Server** trên VS Code, hoặc chạy qua HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi mở `http://localhost:8000/ex12/` (hoặc bài tương ứng) trên trình duyệt.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
