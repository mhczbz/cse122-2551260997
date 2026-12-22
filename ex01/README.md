# Bài 01: Định dạng văn bản thơ "Bốn mùa"

## Giới thiệu bài tập

Bài thực hành số 01 học phần **Nền tảng Phát triển Web (CSE122)** — trình bày bài thơ *"Bốn mùa"* với định dạng văn bản HTML5 và CSS3 cơ bản, phân tách các khổ thơ bằng đường kẻ ngang `<hr>` và phối màu riêng cho từng khổ thơ.


## Minh họa giao diện

![Giao diện Bài 01: Định dạng văn bản thơ 'Bốn mùa'](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Thẻ ngữ nghĩa (`article`, `h1`, `p`, `br`, `hr`), `meta description` và `aria-label` hỗ trợ trợ năng.
- **CSS3:** Định dạng phông chữ, căn lề văn bản, khoảng cách dòng (`line-height`), giới hạn `max-width: 100%` trên màn hình nhỏ, hỗ trợ in ấn (`@media print`) và phân lớp màu sắc theo class (`.kho.xanh`, `.kho.do`).

## Cấu trúc thư mục

```text
ex01/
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
2. Mở trực tiếp tệp `ex01/index.html` trên trình duyệt web, dùng **Live Server** trong VS Code, hoặc chạy máy chủ cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex01/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
