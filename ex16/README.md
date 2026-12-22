# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu bài tập

Bài thực hành số 16 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng ứng dụng **Quản lý danh sách việc cần làm (To-do List)** hoàn toàn bằng JavaScript: thêm công việc mới, đánh dấu hoàn thành (`.o-kiem`, gạch ngang màu `#9ca3af`), xoá từng mục hoặc dọn các việc đã xong và tự động đếm số việc chưa hoàn thành ở chân trang (`.chan-trang`).

## Minh họa giao diện

![Giao diện Ứng dụng To-do List](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`main`, `header`, `form`, `ul`, `li`, `footer.chan-trang`, `aria-label`, `aria-live`, `meta description`, `<script defer>`).
- **CSS3:** Giao diện thẻ tím chủ đạo `#6d28d9`, nút Xoá nền hồng nhạt `#fde2e2` chữ đỏ `#b91c1c`, viền `:focus-visible`, ngắt dòng `overflow-wrap: anywhere`, responsive di động và định dạng in checklist (`@media print`).
- **JavaScript (ES6+):**
  - Quản lý mảng trạng thái đối tượng công việc (`tasks = []` khởi tạo rỗng).
  - Thao tác DOM an toàn bằng `document.createElement` & Event Delegation trên danh sách.
  - Bộ đếm luôn chuẩn hóa theo mẫu `"Còn X việc chưa hoàn thành"`.

## Cấu trúc thư mục

```text
ex16/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── preview.png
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
