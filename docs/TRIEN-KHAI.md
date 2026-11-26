# Đưa ARK Demo lên Vercel

## 1. Đẩy mã nguồn lên GitHub

Tạo một repo trống tên `ark-commerce` trên GitHub. Nếu thư mục dự án chưa có Git, mở Terminal trong thư mục chứa `package.json` rồi chạy:

```sh
git init -b main
git add .
git diff --cached --name-only
git commit -m "ARK static commerce demo"
git remote add origin https://github.com/TEN_TAI_KHOAN/ark-commerce.git
git push -u origin main
```

Thay `TEN_TAI_KHOAN` bằng tên tài khoản GitHub của bạn. Dùng `git remote -v` để kiểm tra kết nối hiện có nếu repo đã được cấu hình. Trước khi commit, kiểm tra danh sách file đã thêm. Cấu hình hiện tại bỏ qua `.env`, dữ liệu SQLite cũ và thư mục build `dist/`.

## 2. Import lên Vercel

1. Mở [Vercel New Project](https://vercel.com/new), kết nối GitHub và chọn repo `ark-commerce`.
2. Bấm **Import**, dùng **Framework Preset** là **Other** và **Root Directory** là thư mục chứa `package.json`. Nếu bạn push từ thẳng thư mục `website`, chọn thư mục gốc của repo.
3. `vercel.json` đã đặt **Build Command** là `npm run build` và **Output Directory** là `dist`. Dùng Node.js **24.x**. Nếu Vercel project đã được tạo với cấu hình cũ, cập nhật các lựa chọn trên trước khi redeploy.
4. Để trống mục **Environment Variables** cho bản demo. Bấm **Deploy**.
5. Khi trạng thái là **Ready**, mở link dự án và thử truy cập trực tiếp `/products`, `/product/FG-S` và `/admin`. Phần rewrite trong `vercel.json` giúp các đường dẫn nội bộ mở được khi truy cập trực tiếp hoặc tải lại trang.

Các lần push sau lên nhánh Production của project sẽ kích hoạt lần triển khai mới. Dữ liệu demo được tạo trong trình duyệt của mỗi khách truy cập.
