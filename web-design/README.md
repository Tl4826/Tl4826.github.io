# Web Design Assignments

Thư mục lưu trữ hai bài tập thiết kế web cơ bản độc lập, được tổ chức trong repository `Tl4826.github.io` để có thể mở và chạy trực tiếp trên GitHub Pages mà không ảnh hưởng đến trang gốc.

## Cấu trúc thư mục

```text
web-design/
├── bai-1-womens-products/   # Bài 1: Women's Products (HTML, CSS, JavaScript)
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── images/
├── bai-2-zero-ao-dai/       # Bài 2: ZÉ.R.O - Website bán áo dài (HTML, CSS, JavaScript)
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── images/
└── README.md
```

## Giới thiệu và liên kết truy cập

### 1. Bài 1 – Women's Products (`bai-1-womens-products/`)
- **Công nghệ:** HTML, CSS, JavaScript thuần.
- **Nội dung:** Trang giới thiệu sản phẩm thời trang nữ với thanh lọc danh mục (`All`, `Clothings`, `Bags`, `Shoes`, `Watches`, `Glasses`), thẻ sản phẩm (`Women Bags`, `Glasses`), nút thêm vào giỏ và banner `FOR WOMEN`.
- **Link GitHub Pages dự kiến:** `https://tl4826.github.io/web-design/bai-1-womens-products/`
- **Nguồn gốc:** Giữ nguyên nội dung từ repository `Tl4826/women-products`.

### 2. Bài 2 – ZÉ.R.O Áo dài (`bai-2-zero-ao-dai/`)
- **Công nghệ:** HTML, CSS, JavaScript thuần.
- **Nội dung:** Website bán áo dài phong cách tối giản gồm header (`ZÉ.R.O`, menu điều hướng, tài khoản, giỏ hàng, thanh tìm kiếm), lưới 4 sản phẩm bán chạy, chức năng tìm kiếm theo tên, thêm vào giỏ, cập nhật số lượng và xem giỏ hàng.
- **Link GitHub Pages dự kiến:** `https://tl4826.github.io/web-design/bai-2-zero-ao-dai/`

## Cách chạy trực tiếp trên máy

Mỗi bài đều hoạt động độc lập, không cần cài đặt thư viện hay backend:
1. Mở trực tiếp file `index.html` trong thư mục bài tương ứng bằng trình duyệt, hoặc
2. Chạy server cục bộ từ thư mục `Tl4826.github.io/`:
   ```bash
   python -m http.server 8080 --bind 127.0.0.1
   ```
   Sau đó truy cập:
   - Bài 1: `http://127.0.0.1:8080/web-design/bai-1-womens-products/`
   - Bài 2: `http://127.0.0.1:8080/web-design/bai-2-zero-ao-dai/`
