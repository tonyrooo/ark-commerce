import { e, icon, link, button, field, textarea, select, form, htmlText, image } from './ui.mjs?v=care-1';
import { policyAdmin } from './policy-admin.mjs';

export function business(ctx, view) {
  const { l,t,money,state,ticketStatus,orderStatus,paymentStatus } = ctx;
  const { heading,empty,productMedia } = view;
  const renderPolicyAdmin = policyAdmin(ctx);
  const f = (name,label,options={}) => field(name,label,options);
  const name = (value) => f('name',l('name'),{value,min:2,max:90,autocomplete:'name'});
  const email = (value) => f('email',l('email'),{value,type:'email',max:254,autocomplete:'email'});
  const phone = (value,required = true) => f('phone',l('phone'),{value,type:'tel',min:8,max:22,autocomplete:'tel',required});
  const addr = (value) => f('address',l('address'),{value,min:8,max:390,autocomplete:'street-address'});
  const pill = str => '<span class="pill">'+e(str)+'</span>';
  const table = (headers,rows) => rows.length ? '<div class="table-wrap"><table><thead><tr>'+headers.map(text=>'<th scope="col">'+e(text)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(html=>'<td>'+html+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>' : '<p class="muted">'+e(l('noData'))+'</p>';
  const date = value => value ? new Intl.DateTimeFormat(state.lang==='vi'?'vi-VN':'en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Ho_Chi_Minh'}).format(new Date(value.replace(' ','T')+(value.endsWith('Z')?'':'Z'))) : '';
  const summarizer = (label,value) => '<div><dt>'+e(label)+'</dt><dd>'+e(value)+'</dd></div>';

  function cartRows() {
    const quote = state.quote;
    return quote?.items.map(item=>{
      const product = state.products.find(row=>row.sku===item.sku);
      const data = 'data-sku="'+e(item.sku)+'"';
      return '<article class="cart-row"><div class="cart-photo">'+(product?productMedia(product,'loading="lazy"'):icon('bag'))+'</div><div><strong>'+(product?'<a href="/product/'+e(item.sku)+'">'+e(item.title)+'</a>':e(item.title))+'</strong><p>'+e(item.price?money(item.price):l('pending'))+'</p>'+
        (item.issue?'<p class="form-error">'+e(item.issue==='low-stock'?t('Vượt số lượng còn hàng','Exceeds available stock'):t('Phiên bản chưa thể đặt hàng','Variant unavailable for ordering'))+'</p>':'')+
        '<div class="quantity">'+button('−','qty-down','outline',data+' aria-label="'+e(t('Giảm số lượng','Decrease quantity'))+'"')+'<span aria-label="'+e(t('Số lượng','Quantity'))+'">'+item.quantity+'</span>'+button('+','qty-up','outline',data+' aria-label="'+e(t('Tăng số lượng','Increase quantity'))+'"')+button(l('remove'),'cart-remove','text',data)+'</div></div></article>';
    }).join('') || '';
  }
  function totals(checkout = false) {
    const q = state.quote;
    return '<dl class="definition totals">'+summarizer(t('Tạm tính','Subtotal'),money(q.subtotal))+
      summarizer(t('Giao hàng dự kiến','Estimated delivery fee'),state.checkout?money(q.shipping):l('noData'))+
      summarizer(t('Giảm giá','Discount'),money(q.discount))+
      (checkout?summarizer(t('Thuế','Tax'),t('Không tính trong demo','Not calculated in demo')):'')+summarizer(t('Tổng thanh toán','Total'),money(q.total))+'</dl>';
  }
  function cart() {
    const q = state.quote;
    const body = q?.items.length?'<div class="two-col cart-layout"><div class="surface">'+cartRows()+'</div><aside class="surface"><h2>'+e(t('Tóm tắt đơn hàng','Order summary'))+'</h2>'+totals()+
      (q.allowed?link('/checkout',l('checkout')):'<p class="muted">'+e(t('Kiểm tra các phiên bản chưa thể đặt trước khi tiếp tục.','Review unavailable variants before proceeding.'))+'</p>')+'</aside></div>':
      empty(t('Giỏ hàng đang trống','Your cart is empty'),t('Các phiên bản có thể đặt sẽ hiển thị nút thêm vào giỏ.','Available variants show an Add to cart button.'),link('/products',l('products')));
    return heading('ARK',l('cart'))+'<section class="wrap content-section">'+body+'</section>';
  }
  function checkout() {
    const q = state.quote;
    if (!state.checkout || !q?.allowed) return heading('ARK',l('checkout'))+'<section class="wrap content-section">'+empty(
      t('Chưa thể xác nhận đơn hàng','Checkout is unavailable'),t('Thêm một phiên bản có hàng mẫu để thử thanh toán.','Add an in-stock sample variant to try checkout.'),link('/cart',l('cart')))+'</section>';
    const user = state.user;
    if (!user) return heading('ARK',l('checkout'))+'<section class="wrap content-section">'+empty(t('Dùng tài khoản mẫu','Use a demo account'),t('Mở tài khoản khách hàng mẫu để thử tạo đơn.','Open the sample customer account to create a demo order.'),link('/account?next=checkout',t('Tiếp tục với demo','Continue with demo')))+'</section>';
    const addresses = state.pageData?.addresses || [];
    const checkoutPolicies = [
      ['/policies/warranty',t('Bảo hành','Warranty')],['/policies/returns',t('Đổi trả và hoàn tiền','Returns and refunds')],
      ['/policies/shipping',t('Vận chuyển','Shipping')],['/policies/privacy',t('Bảo mật','Privacy')],
      ['/policies/terms',t('Điều khoản mua hàng','Purchase terms')]
    ];
    const checklist = '<div class="checkout-policy"><h3>'+e(t('Chính sách mua hàng','Purchase policies'))+'</h3><ul>'+
      checkoutPolicies.map(([path,label])=>'<li><a href="'+path+'">'+e(label)+'</a></li>').join('')+
      '</ul><label class="check"><input type="checkbox" name="purchaseTerms" required><span>'+
      e(t('Tôi đã đọc điều khoản mua hàng và xác nhận tạo đơn mẫu.','I have read the purchase terms and wish to create a demo order.'))+'</span></label></div>';
    const checkoutForm = form('order','<div class="form-grid">'+name(state.delivery.name ?? user.name)+phone(state.delivery.phone ?? user.phone)+'</div>'+
      email(state.delivery.email ?? user.email)+(addresses.length?select('savedAddress',t('Địa chỉ đã lưu','Saved address'),[['',t('Nhập địa chỉ','Enter an address')],...addresses.map(row=>[row.id,row.label])]):'')+
      addr(state.delivery.address ?? addresses[0]?.address ?? t('Địa chỉ minh họa, Đà Nẵng','Sample address, Da Nang'))+select('shipping',t('Vận chuyển','Shipping'),[['danang',t('Giao nội thành Đà Nẵng (mô phỏng)','Local delivery in Da Nang (simulated)')]])+
      select('payment',t('Phương thức thanh toán','Payment method'),[['cod',t('COD mô phỏng','Simulated COD')]])+
      '<p class="muted">'+e(t('Dùng thông tin mẫu để thử đặt hàng. Demo không thu tiền và không phát hành hóa đơn.','Use sample details to try checkout. The demo does not collect money or issue invoices.'))+'</p>'+
      checklist,t('Tạo đơn hàng mẫu','Create demo order'));
    const itemList = q.items.map(item=>{
      const product = state.products.find(row=>row.sku===item.sku);
      return '<li><div><strong>'+e(item.title)+'</strong><span>'+e(t('Phiên bản ', 'Variant ')+(product?.version || item.sku))+' · '+e(money(item.price))+
        ' × '+item.quantity+'</span></div><strong>'+e(money(item.price*item.quantity))+'</strong></li>';
    }).join('');
    return heading('ARK DEMO',l('checkout'),t('Đơn mẫu được lưu trong tab này.','Demo orders are stored in this tab.'))+
      '<section class="wrap content-section checkout-layout"><aside class="surface checkout-review"><div class="checkout-review-head"><h2>'+
      e(t('Kiểm tra đơn hàng','Review order'))+'</h2>'+link('/cart',t('Sửa giỏ hàng','Edit cart'),'outline')+
      '</div><ul class="checkout-items">'+itemList+'</ul>'+
      form('coupon',f('coupon',t('Mã giảm giá','Discount code'),{required:false,max:40,value:state.coupon}),t('Áp dụng','Apply'))+
      '<p class="muted">'+e(t('Mã dùng thử','Sample code'))+' <code>ARKDEMO</code></p>'+
      (q.couponInvalid?'<p class="form-error">'+e(t('Mã giảm giá không khả dụng.','This discount code is unavailable.'))+'</p>':'')+
      totals(true)+'</aside><div class="surface"><h2>'+e(t('Thông tin giao hàng','Delivery details'))+'</h2>'+
      checkoutForm+'</div></section>';
  }
  function demoAccess(admin = false) {
    const title = admin?t('Quản trị mẫu','Sample admin'):t('Tài khoản khách hàng mẫu','Sample customer account');
    const description = admin
      ?t('Xem đơn hàng, tồn kho và số liệu minh họa. Thay đổi chỉ áp dụng trong tab này.','Explore sample orders, stock, and metrics. Changes only apply to this tab.')
      :t('Thử giỏ hàng và xem đơn hàng mẫu bằng tài khoản có sẵn.','Try the cart and browse sample orders with a ready-to-use account.');
    return '<div class="auth surface">'+image('/assets/ark-logo.png','ARK · Lead Protection, Drive Growth','width="636" height="476" class="admin-logo"')+
      '<h2>'+e(title)+'</h2><p class="muted">'+e(description)+'</p><div class="inline-cta admin-sub">'+
      button(admin?t('Mở quản trị demo','Open demo admin'):t('Dùng tài khoản mẫu','Use demo account'),'demo-access','primary','data-key="'+(admin?'admin':'customer')+'"')+
      '</div></div>';
  }
  function reset() {
    return heading('ARK DEMO',t('Tài khoản demo','Demo account'))+'<section class="wrap content-section">'+demoAccess()+'</section>';
  }
  function orderDetail(order) {
    return '<div class="surface"><h2>'+e(t('Chi tiết đơn','Order details'))+'</h2><p><code>'+e(order.id)+'</code></p><dl class="definition">'+
      summarizer(l('status'),orderStatus(order.status))+summarizer(t('Thanh toán','Payment'),paymentStatus(order.payment))+
      summarizer(l('name'),order.customer)+summarizer(l('phone'),order.phone)+summarizer(l('address'),order.address)+
      summarizer(t('Tổng thanh toán','Total'),money(order.total))+'</dl>'+table([l('products'),t('Số lượng','Quantity'),t('Đơn giá','Unit price')],
      order.items.map(x=>[e(x.title),x.quantity,e(money(x.price))]))+'</div>';
  }
  function account() {
    const user = state.user;
    if (!user) return heading('ARK',l('account'),t('Quản lý đơn hàng, địa chỉ và yêu cầu hỗ trợ.','Manage orders, addresses, and support requests.'))+
      '<section class="wrap content-section">'+demoAccess()+'</section>';
    const tab = new URLSearchParams(location.search).get('tab') || 'orders';
    const data = state.pageData || {};
    const tabs = [['orders',t('Đơn hàng','Orders')],['profile',t('Hồ sơ','Profile')],['addresses',t('Địa chỉ đã lưu','Saved addresses')],['tickets',l('support')]];
    let body;
    if (tab==='profile') body = '<div class="surface"><h2>'+e(t('Thông tin cá nhân','Personal details'))+'</h2><p>'+e(user.email)+'</p>'+form('profile',name(user.name)+phone(user.phone,false),l('save'))+'</div>';
    else if (tab==='addresses') body = '<div class="two-col"><div class="surface"><h2>'+e(t('Sổ địa chỉ','Address book'))+'</h2>'+
      ((data.addresses || []).map(row=>'<div class="saved-address"><strong>'+e(row.label)+'</strong><p>'+e(row.address)+'</p>'+button(l('remove'),'address-remove','text','data-key="'+e(row.id)+'"')+'</div>').join('')||'<p>'+e(l('noData'))+'</p>')+'</div><div class="surface"><h2>'+e(t('Thêm địa chỉ','Add an address'))+'</h2>'+
      form('address',f('label',t('Tên gợi nhớ','Label'),{min:1,max:45})+addr(),l('save'))+'</div></div>';
    else if (tab==='tickets') body = '<div class="surface"><h2>'+e(t('Yêu cầu của bạn','Your requests'))+'</h2>'+table([t('Yêu cầu','Request'),l('status'),t('Phản hồi','Reply')],
      (data.tickets||[]).map(x=>[e(x.subject),pill(ticketStatus(x.status)),htmlText(x.reply)]))+link('/support',t('Mở biểu mẫu hỗ trợ','Open support form'),'outline')+'</div>';
    else body = data.order?orderDetail(data.order)+'<div class="inline-cta admin-sub">'+link('/account',t('Tất cả đơn hàng','All orders'),'outline')+link('/support?order='+data.order.id,t('Hỗ trợ về đơn này','Get order support'),'outline')+'</div>':
      '<div class="surface"><h2>'+e(t('Lịch sử đơn hàng','Order history'))+'</h2>'+((data.orders||[]).length?table([t('Đơn hàng','Order'),l('status'),t('Thanh toán','Payment'),t('Tổng','Total')],
        data.orders.map(x=>['<a href="/account?order='+e(x.id)+'">'+e(x.id.slice(0,8))+'</a><br>'+e(date(x.created_at)),pill(orderStatus(x.status)),e(paymentStatus(x.payment)),e(money(x.total))])):'<p>'+e(t('Bạn chưa có đơn hàng.','You have no orders yet.'))+'</p>')+'</div>';
    return heading('ARK',l('account'),t('Xin chào, ','Hello, ')+user.name)+'<section class="wrap content-section"><div class="account-toolbar"><nav class="tabs">'+
      tabs.map(([id,label])=>'<a href="/account?tab='+id+'"'+(id===tab?' aria-current="page"':'')+'>'+e(label)+'</a>').join('')+'</nav><div class="inline-cta">'+
      link('/wishlist',l('wishlist'),'outline')+(user.role==='admin'?link('/admin',l('admin'),'outline'):'')+button(t('Đăng xuất','Sign out'),'logout','text')+'</div></div>'+body+'</section>';
  }

  function admin() {
    if (state.user?.role!=='admin') return heading('ARK DEMO',t('Quản trị demo','Demo admin'))+'<section class="wrap content-section">'+demoAccess(true)+'</section>';
    const q = new URLSearchParams(location.search);
    const tab = q.get('tab') || 'overview';
    const key = q.get('id');
    const tabs = [
      ['overview',t('Tổng quan','Overview')],['products',l('products')],['inventory',t('Tồn kho','Inventory')],['orders',t('Đơn hàng','Orders')],
      ['customers',t('Khách hàng','Customers')],['tickets',l('support')],['inquiries','B2B'],['content',t('Nội dung','Content')],['policies',t('Quản lý chính sách','Policy Management')],['marketing','Marketing']
    ];
    const data = state.pageData;
    let body;
    if (tab==='products') body = adminProducts(data || [],key);
    else if (tab==='inventory') body = adminStock(data);
    else if (tab==='orders') body = key?adminOrder(data):adminOrders(data || []);
    else if (tab==='customers') body = key?adminCustomer(data):adminCustomers(data || []);
    else if (tab==='tickets' || tab==='inquiries') body = adminMessages(data || [],tab);
    else if (tab==='content') body = adminContent(data || []);
    else if (tab==='policies') body = renderPolicyAdmin(data || [],key,q);
    else if (tab==='marketing') body = adminMarketing(data);
    else body = adminOverview(data);
    return '<div class="admin-shell wrap content-section"><aside class="admin-menu">'+image('/assets/ark-logo.png','ARK · Lead Protection, Drive Growth','width="636" height="476" class="admin-logo"')+
      '<nav>'+tabs.map(([id,label])=>'<a href="/admin?tab='+id+'"'+(tab===id?' aria-current="page"':'')+'>'+e(label)+'</a>').join('')+'</nav>'+button(t('Đăng xuất','Sign out'),'logout','text')+'</aside>'+
      '<section class="admin-main"><p class="eyebrow">'+e(t('Quản trị · Dữ liệu minh họa','Admin · Sample data'))+'</p><h1>'+e(tabs.find(x=>x[0]===tab)?.[1] || tabs[0][1])+'</h1>'+body+'</section></div>';
  }
  function adminOverview(data) {
    if (!data) return '<p>'+e(l('noData'))+'</p>';
    const cards = [
      [t('Doanh thu mẫu','Sample revenue'),money(data.revenue)],[t('Đơn hàng','Orders'),data.orders],[t('Giá trị đơn đã thu trung bình','Average collected order'),money(data.average)],
      [t('Đơn đang chờ','Pending orders'),data.pending],[t('SKU tồn thấp','Low-stock SKUs'),data.lowStock],[t('Yêu cầu hoàn tiền','Refund requests'),data.refunds],[t('Phiếu hỗ trợ đang mở','Open tickets'),data.tickets]
    ];
    return '<div class="metrics">'+cards.map(([label,value])=>'<article class="surface"><p>'+e(label)+'</p><strong>'+e(value)+'</strong></article>').join('')+'</div>'+
      '<div class="surface admin-sub"><h2>'+e(t('Bán hàng theo sản phẩm','Sales by product'))+'</h2>'+table(['SKU',t('Số lượng','Quantity'),t('Giá trị trước giảm giá','Gross product value')],data.salesBySku.map(x=>[e(x.sku),x.quantity,e(money(x.amount))]))+
      '<h2>'+e(t('Bán hàng theo kênh','Sales by channel'))+'</h2>'+table([t('Kênh','Channel'),t('Đơn hàng','Orders'),t('Đã thu','Collected')],data.channels.map(x=>[e(x.channel),x.orders,e(money(x.amount))]))+'</div>';
  }
  function adminProducts(items,key) {
    const entry = key && key!=='new' ? items.find(x=>x.sku===key) : null;
    if (key && key!=='new' && !entry) return '<p>'+e(l('noData'))+'</p>';
    if (!key) return link('/admin?tab=products&id=new',t('Thêm SKU','Add SKU'))+table(['SKU',l('products'),t('Giá','Price'),l('status')],items.map(item=>[
      '<a href="/admin?tab=products&id='+e(item.sku)+'">'+e(item.sku)+'</a>',e(item.title),e(item.price?money(item.price):l('pending')),e(l(item.status))
    ]));
    const row = entry || {};
    const numeric = (name,label,value,max) => f(name,label,{value,type:'number',required:false,min:1,max});
    const descriptions = (name,label,value) => textarea(name,label,{value,min:2,max:4000});
    return '<div class="surface">'+form('admin-product',
      '<div class="form-grid">'+(entry?'<p><strong>SKU</strong><br>'+e(row.sku)+'</p>':f('sku','SKU',{min:2,max:36}))+
      select('line',t('Dòng sản phẩm','Product line'),[['floodguard','FLOODGUARD'],['daily-kit','DAILY KIT']],row.line)+
      f('title',t('Tên sản phẩm','Product title'),{value:row.title,min:2,max:100})+f('version',t('Phiên bản','Variant'),{value:row.version,max:32})+
      select('status',l('status'),['development','coming-soon','active','archived'].map(id=>[id,l(id)]),row.status)+numeric('price',t('Giá (₫)','Price (₫)'),row.price,1000000000)+'</div>'+
      '<div class="form-grid">'+descriptions('description_vi',t('Mô tả (VI)','Description (VI)'),row.description_vi)+descriptions('description_en',t('Mô tả (EN)','Description (EN)'),row.description_en)+
      textarea('specs_vi',t('Thông số (VI)','Specifications (VI)'),{value:row.specs_vi,required:false,min:0,max:4000})+
      textarea('specs_en',t('Thông số (EN)','Specifications (EN)'),{value:row.specs_en,required:false,min:0,max:4000})+'</div>'+
      '<h2>'+e(t('Giới hạn kích thước xe','Vehicle fit limits'))+'</h2><div class="form-grid three">'+numeric('fit_l',l('length'),row.fit_l,10000)+numeric('fit_w',l('width'),row.fit_w,10000)+numeric('fit_h',l('height'),row.fit_h,10000)+'</div>'+
      '<label class="check"><input type="checkbox" name="fit_verified" '+(row.fit_verified?'checked':'')+'>'+e(t('Dùng số đo mẫu trong công cụ tìm kích cỡ','Use these sample fit limits in the size finder'))+'</label>'+
      '<h2>'+e(t('Kích thước bao bên ngoài (mẫu)','Outer product dimensions (sample)'))+'</h2><div class="form-grid three">'+numeric('outer_l',l('length'),row.outer_l,10000)+numeric('outer_w',l('width'),row.outer_w,10000)+numeric('outer_h',l('height'),row.outer_h,10000)+'</div>'+
      textarea('images',t('Ảnh mẫu (mỗi đường dẫn /assets/ một dòng)','Sample images (one /assets/ path per line)'),{value:row.images?.join('\n'),required:false,min:0,max:12000}),l('save'),entry?'data-key="'+e(row.sku)+'"':'')+'</div>';
  }
  function adminStock(data) {
    if (!data) return '<p>'+e(l('noData'))+'</p>';
    return '<div class="surface"><h2>'+e(t('Nhập, xuất và điều chỉnh','Stock movements'))+'</h2>'+
      form('admin-stock','<div class="form-grid">'+select('sku','SKU',data.stock.map(x=>[x.sku,x.sku+' · '+x.title]))+
      f('delta',t('Thay đổi (+ nhập, − xuất)','Change (+ in, − out)'),{type:'number',min:-1000000,max:1000000})+'</div>'+
      f('reason',t('Lý do','Reason'),{min:3,max:220}),l('save'))+'</div><div class="surface admin-sub"><h2>'+e(t('Tồn kho theo SKU','Stock by SKU'))+'</h2>'+
      table(['SKU',l('status'),t('Số lượng','Quantity')],data.stock.map(x=>[e(x.sku),e(l(x.status)),x.quantity]))+'<h2>'+e(t('Lịch sử điều chỉnh','Movement history'))+'</h2>'+
      table(['SKU',t('Thay đổi','Change'),t('Lý do','Reason'),t('Thời gian','Date')],data.history.map(x=>[e(x.sku),x.delta,e(x.reason),e(date(x.created_at))]))+'</div>';
  }
  function adminOrders(data) {
    return table([t('Đơn hàng','Order'),t('Khách hàng','Customer'),l('status'),t('Thanh toán','Payment'),t('Tổng','Total')],
      data.map(x=>['<a href="/admin?tab=orders&id='+e(x.id)+'">'+e(x.id.slice(0,8))+'</a>',e(x.customer),pill(orderStatus(x.status)),e(paymentStatus(x.payment)),e(money(x.total))]));
  }
  function adminOrder(data) {
    if (!data) return '<p>'+e(l('noData'))+'</p>';
    const possible = { pending:['processing','cancelled'],processing:['shipped','cancelled'],shipped:['delivered'],delivered:[],cancelled:[] };
    return orderDetail(data)+'<div class="surface admin-sub"><h2>'+e(t('Cập nhật đơn','Update order'))+'</h2>'+
      form('admin-order',select('status',l('status'),[data.status,...possible[data.status]].map(value=>[value,orderStatus(value)]),data.status)+
      (data.status === 'delivered' && data.payment !== 'collected'?'<label class="check"><input name="collected" type="checkbox">'+e(t('Mô phỏng đã thu tiền COD','Simulate COD collected'))+'</label>':''),l('save'),'data-key="'+e(data.id)+'"')+'</div>';
  }
  function adminCustomers(data) {
    return table([l('name'),l('email'),l('phone')],data.map(x=>['<a href="/admin?tab=customers&id='+e(x.id)+'">'+e(x.name)+'</a>',e(x.email),e(x.phone)]));
  }
  function adminCustomer(data) {
    if (!data) return '<p>'+e(l('noData'))+'</p>';
    const { customer } = data;
    return '<div class="surface"><h2>'+e(customer.name)+'</h2><p>'+e(customer.email)+' · '+e(customer.phone)+'</p><h2>'+e(t('Đơn hàng','Orders'))+'</h2>'+
      table([t('Đơn hàng','Order'),l('status'),t('Tổng','Total')],data.orders.map(x=>['<a href="/admin?tab=orders&id='+e(x.id)+'">'+e(x.id.slice(0,8))+'</a>',e(orderStatus(x.status)),e(money(x.total))]))+
      '<h2>'+e(l('support'))+'</h2>'+table([t('Yêu cầu','Ticket'),l('status')],data.tickets.map(x=>[e(x.subject),e(ticketStatus(x.status))]))+'</div>';
  }
  function adminMessages(data,tab) {
    const b2b = tab==='inquiries';
    if (!data.length) return '<p>'+e(l('noData'))+'</p>';
    return data.map(x=>'<details class="admin-sub"><summary>'+e((b2b?x.organization:x.subject)+' · '+ticketStatus(x.status))+'</summary><p>'+e(x.name+' · '+x.email+(x.phone?' · '+x.phone:''))+'</p><p>'+e(x.kind)+' · '+e(date(x.created_at))+'</p>'+(x.order_id?'<a href="/admin?tab=orders&id='+e(x.order_id)+'">'+e(t('Xem đơn liên quan','View related order'))+'</a>':'')+'<p>'+htmlText(x.body)+'</p>'+
      form(b2b?'admin-inquiry':'admin-ticket',select('status',l('status'),['new','in-progress','closed'].map(id=>[id,ticketStatus(id)]),x.status)+
      textarea(b2b?'notes':'reply',b2b?t('Ghi chú và báo giá','Notes and quotation'):t('Phản hồi','Reply'),{value:b2b?x.notes:x.reply,required:false,min:0,max:4000}),l('save'),'data-key="'+e(x.id)+'"')+'</details>').join('');
  }
  function adminContent(data) {
    return '<div class="surface"><h2>'+e(t('Thêm hoặc cập nhật nội dung','Add or update content'))+'</h2><p class="muted">banner.title · guide.installation · test.stability · article.prep.title · faq.stock.body</p>'+
      form('admin-content',f('key',t('Khóa nội dung','Content key'),{min:3,max:80})+textarea('vi','Tiếng Việt',{required:false,min:0,max:9000})+textarea('en','English',{required:false,min:0,max:9000}),l('save'))+
      table([t('Khóa','Key'),'VI','EN'],data.map(x=>[button(x.key,'edit-content','text','data-key="'+e(x.key)+'"'),e(x.vi.slice(0,100)),e(x.en.slice(0,100))]))+'</div>';
  }
  function adminMarketing(data) {
    const coupons = data?.coupons || [];
    return '<div class="surface"><h2>'+e(t('Theo dõi truy cập','Traffic and conversion'))+'</h2><p>'+e(t('Chưa kết nối công cụ phân tích truy cập.','Traffic analytics is not connected.'))+'</p></div><div class="surface admin-sub"><h2>'+e(t('Mã giảm giá','Discount codes'))+'</h2>'+
      form('admin-coupon','<div class="form-grid">'+f('code',t('Mã','Code'),{min:2,max:40})+f('amount',t('Mức giảm (₫)','Discount (₫)'),{type:'number',min:1,max:1000000000})+'</div><label class="check"><input type="checkbox" name="active">'+e(t('Đang áp dụng','Active'))+'</label>',l('save'))+
      table([t('Mã','Code'),t('Mức giảm','Discount'),l('status'),t('Lượt dùng','Uses'),t('Tổng giảm','Discount applied')],coupons.map(x=>[e(x.code),e(money(x.amount)),e(x.active?t('Đang áp dụng','Active'):t('Tắt','Inactive')),x.uses,e(money(x.redeemed))]))+'</div>';
  }
  return { cart, checkout, account, admin, reset };
}
