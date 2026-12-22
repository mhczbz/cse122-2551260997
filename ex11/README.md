# Bài 11: Thư viện ảnh danh thắng Việt Nam

## Giới thiệu bài tập

Bài thực hành số 11 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế **Thư viện ảnh 6 danh thắng tiêu biểu của Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) trên giao diện nền tối hiện đại.

![Vịnh Hạ Long](images/1-vinh-ha-long.jpg)


## Minh họa giao diện

![Giao diện Bài 11: Thư viện ảnh danh thắng Việt Nam](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Minh họa cặp thẻ ngữ nghĩa `<figure>` và `<figcaption>` kết hợp `main`, `header`, `img` (`loading="lazy" decoding="async"`) và `meta description`.
- **CSS3:** Lưới ảnh 3 cột responsive bằng CSS Grid (`repeat(3, 1fr)`), đồng bộ khung ảnh với `object-fit: cover`, hỗ trợ `prefers-reduced-motion` và định dạng in ấn (`@media print`).

## Cấu trúc thư mục

```text
ex11/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Hướng dẫn cài đặt & cách chạy

1. Clone repository về máy:
   ```bash
   git clone https://github.com/mhczbz/cse122-2551260997.git
   cd cse122-2551260997
   ```
2. Mở trực tiếp tệp `ex11/index.html` trên trình duyệt web, hoặc chạy HTTP server cục bộ:
   ```bash
   python -m http.server 8000
   ```
   rồi truy cập `http://localhost:8000/ex11/`.

## Thông tin tác giả

- **Họ và tên:** Nguyễn Mạnh Cường
- **Lớp:** 67ANM2
- **Mã sinh viên:** 2551260997
