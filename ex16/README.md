# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu bài tập

Bài thực hành số 16 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng ứng dụng **Quản lý danh sách việc cần làm (To-do List)** hoàn toàn bằng JavaScript: thêm công việc mới, đánh dấu hoàn thành (gạch ngang văn bản), xoá từng mục hoặc dọn các việc đã xong và tự động đếm số việc chưa hoàn thành.

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`main`, `header`, `form`, `ul`, `li`, `footer`, `aria-live`).
- **CSS3:** Biến CSS (`:root`), giao diện thẻ tím hiện đại (`#6320ee`), Flexbox, trạng thái hoàn thành gạch ngang và responsive cho màn hình di động.
- **JavaScript (ES6+):**
  - Quản lý mảng trạng thái đối tượng công việc (`tasks`).
  - Thao tác DOM an toàn bằng `document.createElement` & Event Delegation trên danh sách.
  - Tự động tính toán và cập nhật bộ đếm công việc chưa hoàn thành.

## Cấu trúc thư mục

```text
ex16/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp `ex16/index.html` trên trình duyệt hoặc chạy qua HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex16/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
