# Bài 08: Trang tin chuyên mục "Ai? Cái gì? Ở đâu?"

## Giới thiệu bài tập

Bài thực hành số 08 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang tổng hợp tin tức đa chuyên mục **"Ai? Cái gì? Ở đâu? ..."** với thanh menu điều hướng bên trái và liên kết neo nội trang (*anchor links* `#tinh-yeu`, `#suc-khoe`, `#am-thuc`, `#am-nhac`, `#top`).


## Minh họa giao diện

![Giao diện Bài 08: Chuyên mục 'Ai? Cái gì? Ở đâu?'](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc bố cục trang tin (`header`, `nav`, `main`, `section`, `article`, liên kết neo `<a href="#...">`), bổ sung `meta description` và `loading="lazy" decoding="async"` cho hình ảnh.
- **CSS3:** Bố cục 2 cột responsive, cuộn mượt có tôn trọng `prefers-reduced-motion`, viền `:focus-visible` cho liên kết điều hướng và định dạng in ấn (`@media print`).

## Cấu trúc thư mục

```text
ex08/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Am_thuc.jpg
    ├── comtrua.jpg
    ├── Nhac_dan_ca.jpg
    ├── nhac_thieu_nhi.jpg
    ├── nosmoke.jpg
    ├── Suc_khoe_03.jpg
    └── traucau.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `ex08/index.html` trên trình duyệt web, hoặc chạy máy chủ cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex08/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
