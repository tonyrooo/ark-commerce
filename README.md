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

## Chính sách và hỗ trợ khách hàng

- [Trung tâm chính sách](http://127.0.0.1:4173/policies) có chín trang Việt–Anh. Nội dung hiện là dự thảo cho đồ án Business Plan.
- [Trung tâm hỗ trợ](http://127.0.0.1:4173/support) có dữ liệu điền sẵn để tra cứu đơn, bảo hành và yêu cầu mẫu. Biểu mẫu mới chỉ xem trước thông tin và ảnh đã chọn.
- [Quản lý chính sách](http://127.0.0.1:4173/admin?tab=policies) lưu bản sửa và lịch sử trong phiên demo. Nội dung trang chính sách lấy từ `public/policy-data.mjs`.

## Mô hình 3D FLOODGUARD

Mở một phiên bản **FLOODGUARD** rồi bấm **Xem mô hình 3D** dưới ảnh. Trình xem dùng mô hình FLOODGUARD v2 cho các phiên bản sản phẩm. Nút **Xem tách lớp** phát chuyển động tách và lắp lại có sẵn trong tệp.

Tệp web đã tối ưu nằm ở `public/models/floodguard-v2.glb`. Trình xem dùng Three.js r186, được đóng gói cục bộ cùng giấy phép tại `public/vendor/three/LICENSE.txt`.

## Build và kiểm thử

```sh
node scripts/build.mjs
node --test test/demo.test.mjs
```

Bản tĩnh được xuất vào `dist/`. Docker, cơ sở dữ liệu, tài khoản email và biến môi trường không cần thiết cho bản demo.

- [Đưa mã nguồn lên GitHub và deploy với Vercel](docs/TRIEN-KHAI.md)
- [Thử các trang quản trị](docs/QUAN-TRI.md)
