export const labels = {
  home:['Trang chủ','Home'], products:['Sản phẩm','Products'], floodguard:['FLOODGUARD','FLOODGUARD'], daily:['DAILY KIT','DAILY KIT'],
  finder:['Tìm kích cỡ','Size finder'], how:['Cấu tạo','How it works'], about:['Về ARK','About ARK'],
  knowledge:['Kiến thức','Knowledge'], partners:['Hợp tác','Partners'], support:['Hỗ trợ','Support'], policies:['Chính sách','Policies'],
  account:['Tài khoản','Account'], wishlist:['Yêu thích','Wishlist'], cart:['Giỏ hàng','Cart'], search:['Tìm kiếm','Search'],
  compare:['So sánh','Compare'], checkout:['Thanh toán','Checkout'], admin:['Quản trị','Admin'], close:['Đóng','Close'],
  pending:['Giá đang được cập nhật','Price pending confirmation'], development:['Đang phát triển','In development'],
  'coming-soon':['Sắp ra mắt','Coming soon'], active:['Đã duyệt bán','Approved for sale'], archived:['Đã lưu trữ','Archived'],
  back:['Quay lại','Back'], next:['Tiếp tục','Continue'], save:['Lưu','Save'], submit:['Gửi yêu cầu','Submit request'],
  email:['Email','Email'], name:['Họ tên','Full name'], phone:['Số điện thoại','Phone'], password:['Mật khẩu','Password'],
  address:['Địa chỉ','Address'], message:['Nội dung','Message'], status:['Trạng thái','Status'],
  length:['Dài (mm)','Length (mm)'], width:['Rộng (mm)','Width (mm)'], height:['Cao (mm)','Height (mm)'],
  noData:['Chưa có dữ liệu','No data available'], verify:['Chờ xác minh','Pending verification'], add:['Thêm vào giỏ','Add to cart'],
  details:['Xem chi tiết','View details'], remove:['Xóa','Remove'], adminSign:['Đăng nhập quản trị','Admin sign-in'],
  loading:['Đang tải…','Loading…'], testPending:['Chờ thử nghiệm','Testing pending'], soldOut:['Hết hàng','Out of stock']
};
export const errors = {
  'invalid-fields':['Kiểm tra lại nội dung các trường rồi thử lại.','Review the fields and try again.'],
  'login-required':['Vui lòng đăng nhập để tiếp tục.','Sign in to continue.'],
  forbidden:['Tài khoản này chưa có quyền truy cập.','This account does not have access.'],
  'invalid-login':['Email hoặc mật khẩu chưa chính xác.','Email or password is incorrect.'],
  'registration-unavailable':['Không thể đăng ký với email này.','This email cannot be registered.'],
  'terms-required':['Hãy xác nhận đã đọc điều khoản mua hàng.','Please confirm you have read the purchase terms.'],
  'contact-invalid':['Nhập email hoặc số điện thoại hợp lệ.','Enter a valid email or phone number.'],
  'photo-invalid':['Chọn ảnh JPG, PNG hoặc WebP tối đa 5 MB.','Choose a JPG, PNG or WebP image up to 5 MB.'],
  'lookup-missing':['Không tìm thấy hồ sơ mẫu. Kiểm tra lại mã và email.','No matching sample record. Check the reference and email.'],
  'policy-stale':['Đã có phiên bản mới hơn. Tải lại trang để xem trước khi lưu.','A newer revision exists. Reload to review it before saving.'],
  'policy-review-changed':['Hãy lưu nội dung đã đổi ở trạng thái Chờ duyệt trước khi mô phỏng ban hành.','Save the changed content in Review before simulating publication.'],
  'policy-workflow':['Chuyển bản nháp sang Chờ duyệt. Để mô phỏng Ban hành, cần bản đã chờ duyệt, ngày hiệu lực và xác nhận riêng.','Move a draft to Review first. Simulated publishing requires a revision in Review, an effective date and explicit approval.'],
  'checkout-disabled':['ARK chưa mở nhận đơn hàng.','ARK is not accepting orders yet.'],
  'cart-changed':['Giá, mã giảm giá hoặc tồn kho đã thay đổi. Vui lòng xem lại giỏ hàng.','Price, coupon, or stock has changed. Review your cart.'],
  'low-stock':['Số lượng vượt quá tồn kho hiện tại.','Quantity exceeds current stock.'],
  'rate-limit':['Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.','Too many requests. Try again later.'],
  'duplicate-sku':['SKU đã tồn tại.','This SKU already exists.'],
  missing:['Không tìm thấy dữ liệu.','We could not find that record.'],
  'reset-unavailable':['ARK chưa cấu hình email đặt lại mật khẩu.','Password reset email is not configured.'],
  'reset-expired':['Liên kết hết hạn hoặc đã được sử dụng.','This link has expired or has already been used.'],
  'server-error':['Có lỗi kết nối. Vui lòng thử lại.','Connection error. Try again.']
};
export const nav = [
  ['/','home'], ['/products','products'], ['/floodguard','floodguard'], ['/daily-kit','daily'], ['/size-finder','finder'],
  ['/how-it-works','how'], ['/about','about'], ['/knowledge','knowledge'], ['/partners','partners'], ['/support','support']
];
export const parts = [
  ['Lớp bao che ngoài','Outer protective cover','Lớp bao che phía trên và xung quanh xe trong thiết kế đề xuất.','The proposed enclosure layer above and around the parked vehicle.'],
  ['Đáy bao bảo vệ','Lower protective basin','Phần đáy kết nối với lớp bao che ngoài.','The lower section of the enclosure design.'],
  ['Khoang khí hai bên','Side inflatable chambers','Các khoang khí đặt dọc hai bên thiết kế. Khả năng tạo lực nổi đang chờ thử nghiệm.','Air chambers positioned along the sides. Buoyancy is pending testing.'],
  ['Van khí','Air valves','Điểm tiếp cận để cấp và xả khí trong thiết kế.','Proposed air inlet and outlet points.'],
  ['Khóa kéo và mối kín','Zipper and sealing system','Hệ thống đóng mở và kết nối mép bao. Độ kín đang chờ thử nghiệm.','The proposed closing and seam system. Sealing performance is pending testing.'],
  ['Điểm neo gia cường','Reinforced anchor points','Vị trí kết nối dây neo trên thiết kế. Khả năng chịu lực đang chờ thử nghiệm.','Proposed strap attachment points. Load capability is pending testing.'],
  ['Dây neo','Anchoring straps','Chi tiết kết nối với các điểm neo đề xuất.','Proposed straps that connect to the anchor points.'],
  ['Lớp sàn bảo vệ','Protective floor layer','Lớp sàn tại vị trí đặt xe bên trong bao.','The proposed floor layer where the vehicle would sit.']
];
export const trials = [
  ['waterproofing','Độ kín nước','Waterproofing'], ['buoyancy','Lực nổi','Buoyancy'], ['stability','Độ ổn định','Stability'],
  ['anchoring','Khả năng neo','Anchoring'], ['durability','Độ bền vật liệu','Material durability'], ['installation','Thời gian lắp đặt','Installation time']
];
export const supportKinds = [
  ['general','Liên hệ chung','General inquiry'],['installation','Hỗ trợ lắp đặt','Installation support'],
  ['warranty','Yêu cầu bảo hành','Warranty request'],['return','Yêu cầu đổi trả','Return request'],
  ['refund','Yêu cầu hoàn tiền','Refund request'],['complaint','Gửi khiếu nại','Complaint']
];
export const inquiryKinds = [
  ['wholesale','Tìm hiểu bán sỉ','Wholesale inquiry'],['quote','Yêu cầu báo giá','Request a quotation'],
  ['institution','Giải pháp tổ chức','Institutional solutions'],['partnership','Đăng ký hợp tác','Partnership registration'],
  ['sales','Liên hệ kinh doanh','Contact sales']
];
export const vehicleKinds = [
  ['petrol','Xe máy xăng','Petrol motorcycle'],['electric','Xe máy điện','Electric motorcycle'],
  ['scooter','Xe tay ga','Scooter'],['other','Xe hai bánh khác','Other two-wheeler']
];
export const library = [
  ['prep','Chuẩn bị mùa mưa','Rainy season preparation','Lập danh sách chuẩn bị cho xe','Prepare a checklist for your ride',
    'Ghi lại kích thước xe, tìm hiểu các phương án gửi xe và theo dõi dự báo từ nguồn chính thức trước khi lên lịch di chuyển.',
    'Record your vehicle dimensions, review parking options, and check forecasts from official sources before planning travel.'],
  ['flood','Xe máy và ngập nước','Motorcycles and flooding','Tìm hiểu phạm vi của FLOODGUARD','Understand the scope of FLOODGUARD',
    'FLOODGUARD được đề xuất cho xe đang đỗ. ARK sẽ cập nhật kết quả thử nghiệm độ kín, lực nổi, ổn định và khả năng neo khi có dữ liệu được xác nhận.',
    'FLOODGUARD is proposed for parked vehicles. ARK will update waterproofing, buoyancy, stability, and anchoring results as data is confirmed.'],
  ['maintenance','Bảo dưỡng xe','Vehicle maintenance','Tìm hướng dẫn theo đúng mẫu xe','Find guidance for your vehicle model',
    'Dùng sách hướng dẫn của nhà sản xuất hoặc liên hệ cơ sở dịch vụ có chuyên môn để tìm yêu cầu bảo dưỡng riêng của mẫu xe.',
    'Use the manufacturer’s manual or contact a qualified service provider for maintenance requirements specific to your vehicle.'],
  ['parking','Điều kiện đỗ xe','Parking conditions','Ghi lại kích thước vị trí đỗ','Record your parking space dimensions',
    'Khi tìm kích cỡ, hãy ghi lại kích thước xe và đặc điểm vị trí đỗ, gồm không gian xung quanh và giới hạn lối vào.',
    'When looking for a size, note the vehicle dimensions and parking conditions, including surrounding space and access restrictions.'],
  ['guides','Hướng dẫn sản phẩm','Product guides','Theo dõi tài liệu FLOODGUARD','Check FLOODGUARD documentation',
    'Hướng dẫn lắp đặt sẽ xuất hiện trên trang Cấu tạo khi tài liệu kỹ thuật được xác nhận.',
    'Installation guidance will appear on the How it works page once technical materials are confirmed.'],
  ['faq','Câu hỏi thường gặp','Frequently asked questions','Giá và tình trạng mở bán','Pricing and ordering',
    'Trang sản phẩm hiển thị giá, trạng thái và tồn kho theo dữ liệu hiện tại của ARK. Những phiên bản đang phát triển chưa nhận đặt hàng.',
    'Product pages display current ARK pricing, status, and stock. Versions in development are not open for orders.']
];
