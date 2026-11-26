# ARK Commerce Demo

Bản demo tĩnh của ARK, có đủ các trang cửa hàng Việt–Anh, danh mục sáu SKU, tìm kích cỡ, giỏ hàng, thanh toán mô phỏng và quản trị mẫu. Giá, số đo, tồn kho và đơn hàng trong demo là dữ liệu minh họa.

Giao diện đọc dữ liệu mẫu trong `public/mock-data.mjs` và xử lý tương tác bằng `public/mock-api.mjs`. Dữ liệu thử của khách và quản trị được giữ trong phiên của tab. Giao diện demo dùng cùng một URL local khi xem trên máy và có thể xuất thành tệp tĩnh để đưa lên Vercel.

## Xem trên máy Mac

Mở `Mo ARK.command` từ Finder, rồi truy cập [ARK Demo](http://127.0.0.1:4173/). Giữ cửa sổ Terminal mở khi dùng. Có thể chạy trực tiếp bằng Node.js 24:

```sh
node scripts/preview.mjs
```

- Vào **Sản phẩm → FLOODGUARD S hoặc M** để thử thêm vào giỏ và tạo đơn mẫu. Khi được yêu cầu, chọn **Dùng tài khoản mẫu**. Mã giảm minh họa là `ARKDEMO`.
- Vào [Quản trị demo](http://127.0.0.1:4173/admin) và chọn **Mở quản trị demo** để xem số liệu, giá, tồn kho và đơn hàng mẫu.
- Mở một phiên trình duyệt mới để bắt đầu từ dữ liệu gốc. Có thể tải lại trang trong cùng tab để tiếp tục phiên thử.

## Mô hình 3D FLOODGUARD

Mở một phiên bản **FLOODGUARD** rồi bấm **Xem mô hình 3D** dưới ảnh. Trình xem có các góc tổng thể, bên hông, phía sau, từ trên và cận cảnh khóa đai. Tải tệp độc lập tại `public/models/floodguard.glb`. Tệp dùng chung cho các phiên bản FLOODGUARD để minh họa ngoại hình theo ảnh tham chiếu.

Khi sửa hình học hoặc vật liệu trong mã nguồn, tạo lại tệp bằng `node scripts/build-floodguard-model.mjs` rồi build website. Trình xem dùng Three.js r186, được đóng gói cục bộ cùng giấy phép tại `public/vendor/three/LICENSE.txt`.

## Build và kiểm thử

```sh
node scripts/build.mjs
node --test test/demo.test.mjs
```

Bản tĩnh được xuất vào `dist/`. Docker, cơ sở dữ liệu, tài khoản email và biến môi trường không cần thiết cho bản demo.

- [Đưa mã nguồn lên GitHub và deploy với Vercel](docs/TRIEN-KHAI.md)
- [Thử các trang quản trị](docs/QUAN-TRI.md)
