import { parts, trials, vehicleKinds, policyNames, library, supportKinds, inquiryKinds } from './copy.mjs';
import { e, image, icon, iconButton, link, button, field, select, textarea, form, htmlText } from './ui.mjs?v=ark-3d';

export function storefront(ctx) {
  const { l,t,idx,money,dim,outer,status,state,content } = ctx;
  const photo = '/assets/floodguard.jpg';
  const productPath = sku => '/product/' + sku;
  const options = items => items.map(([id,vi,en]) => [id,t(vi,en)]);
  const iconLabel = (id,title,description) => '<div class="icon-label"><span>'+icon(id)+'</span><div><strong>'+e(title)+'</strong><p>'+e(description)+'</p></div></div>';
  function heading(eyebrow,title,description = '') {
    return '<header class="page-heading"><div class="wrap"><p class="eyebrow">'+e(eyebrow)+'</p><h1>'+e(title)+'</h1>'+(description?'<p class="lede">'+e(description)+'</p>':'')+'</div></header>';
  }
  const empty = (title,desc,action='') => '<div class="empty"><span>'+icon('layers')+'</span><h2>'+e(title)+'</h2><p>'+e(desc)+'</p>'+action+'</div>';
  const imagePending = () => '<div class="image-pending">'+icon('photo')+'<span>'+e(t('Ảnh đang cập nhật','Image pending'))+'</span></div>';
  function productMedia(item,attrs='') {
    return item.images[0] ? image(item.images[0],item.title,attrs) : imagePending();
  }
  function productCard(item) {
    const saved = state.wishlist.includes(item.sku);
    const compared = state.comparison.includes(item.sku);
    return '<article class="product-card"><div class="product-image"><a class="product-media-link" href="'+productPath(item.sku)+'" aria-label="'+e(item.title)+'">'+productMedia(item,'loading="lazy"')+'</a><span class="product-tag">'+e(status(item))+'</span>'+
      iconButton('heart',saved?t('Bỏ yêu thích','Remove from wishlist'):l('wishlist'),'wishlist','data-sku="'+e(item.sku)+'" aria-pressed="'+saved+'"')+'</div><div class="product-body"><p class="product-sku">'+e(item.sku)+'</p><h3><a href="'+productPath(item.sku)+'">'+e(item.title)+'</a></h3><p class="price">'+e(item.price?money(item.price):l('pending'))+'</p><div class="product-actions">'+
      (item.purchasable?button(l('add'),'add-cart','primary','data-sku="'+e(item.sku)+'"'):link(productPath(item.sku),l('details'),'outline'))+
      iconButton('comparison',l('compare'),'compare','data-sku="'+e(item.sku)+'" aria-pressed="'+compared+'"')+'</div></div></article>';
  }
  const gallery = items => '<div class="product-grid">'+items.map(productCard).join('')+'</div>';
  function featuredLines() {
    return '<div class="line-grid"><article class="line-feature flood-line">'+image(photo,t('Hình ảnh thiết kế FLOODGUARD','FLOODGUARD design image'),'loading="lazy" width="656" height="496"')+'<div class="line-content"><p class="eyebrow">'+e(t('Dành cho xe đang đỗ','For parked motorcycles'))+'</p><h3>FLOODGUARD</h3><p>'+e(t('Thiết kế bao che đề xuất cho xe máy và xe máy điện tại các khu vực có nguy cơ ngập.','A proposed enclosure for motorcycles and electric motorbikes in flood-prone locations.'))+'</p>'+link('/floodguard',t('Khám phá FLOODGUARD','Explore FLOODGUARD'),'light')+'</div></article>'+
      '<article class="line-feature daily-line"><div class="daily-pattern" aria-hidden="true"></div><div class="daily-mark" aria-hidden="true">'+icon('layers')+'</div><div class="line-content"><p class="eyebrow">'+e(t('Dành cho hành trình hằng ngày','For everyday rides'))+'</p><h3>DAILY KIT</h3><p>'+e(t('Dòng phụ kiện hỗ trợ người đi xe trong điều kiện thời tiết hằng ngày.','An accessory line for everyday riding conditions.'))+'</p>'+link('/daily-kit',t('Khám phá DAILY KIT','Discover DAILY KIT'),'outline')+'</div></article></div>';
  }
  function sizeBanner() {
    return '<section class="wrap section"><div class="size-banner"><div><p class="eyebrow">'+e(l('finder'))+'</p><h2>'+e(t('FLOODGUARD nào vừa với xe bạn?','Which FLOODGUARD fits your ride?'))+'</h2><p>'+e(t('Nhập kích thước xe và điều kiện đỗ để đối chiếu với số đo mẫu.','Enter vehicle dimensions and parking conditions to compare with sample measurements.'))+'</p>'+link('/size-finder',t('Tìm kích cỡ cho xe','Find my size'),'lime')+'</div><span class="size-art" aria-hidden="true">'+icon('ruler')+'</span></div></section>';
  }
  function finalBanner() {
    return '<section class="final-cta"><div class="wrap final-inner"><h2>'+e(t('Sẵn sàng hơn cùng ARK.','Be prepared with ARK.'))+'</h2>'+link('/products',t('Khám phá sản phẩm','Explore our products'),'lime')+'</div></section>';
  }
  function home() {
    const title = content('banner.title');
    return '<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><p class="eyebrow hero-kicker"><span></span> LEAD PROTECTION, DRIVE GROWTH</p><h1>'+
      (title?e(title):t('Bảo vệ xe.<br><em>Sẵn sàng trước<br> thời tiết.</em>','Protect your ride.<br><em>Prepare for<br> the weather.</em>'))+
      '</h1><p class="hero-description">'+e(content('banner.body') || t('Khám phá các giải pháp ARK đang phát triển cho xe máy và xe máy điện trước mưa, bùn đất và nguy cơ ngập nước.','Explore ARK’s proposed solutions for preparing motorcycles and electric motorbikes for rain, mud, and flooding-related risks.'))+'</p><div class="hero-actions">'+
      link('/floodguard',t('Khám phá FLOODGUARD','Explore FLOODGUARD'))+link('/daily-kit',t('Xem DAILY KIT','Discover DAILY KIT'),'outline')+'</div></div>'+
      '<figure class="hero-visual">'+image(photo,t('Thiết kế ARK FLOODGUARD xanh dương và cam che xe máy đang đỗ','Blue and orange ARK FLOODGUARD design enclosing a parked motorcycle'),'fetchpriority="high" width="656" height="496"')+'<figcaption><div><small>ARK PRODUCT DESIGN</small><strong>FLOODGUARD</strong></div><span><i></i>'+e(l('development'))+'</span></figcaption></figure></div></section>'+
      '<section class="trust-strip"><div class="wrap trust-grid">'+iconLabel('shield',t('Dành cho xe máy','Built around two-wheelers'),t('Xe máy và xe máy điện','Motorcycles and electric motorbikes'))+
      iconLabel('location',t('Tập trung tại Đà Nẵng','Focused on Da Nang'),t('Thị trường giai đoạn 2027–2031','Market focus for 2027–2031'))+
      iconLabel('ruler',t('Tìm kích cỡ theo xe','Find your size'),t('Đối chiếu số đo mẫu','Compare sample measurements'))+'</div></section>'+
      '<section class="wrap section"><div class="section-head"><div><p class="eyebrow">'+e(t('Bộ sưu tập ARK','The ARK collection'))+'</p><h2>'+e(t('Khám phá dòng sản phẩm','Explore the lineup'))+'</h2></div>'+link('/products',t('Xem tất cả sản phẩm','See all products'),'outline')+'</div>'+featuredLines()+'</section>'+
      '<section class="weather-band"><div class="wrap weather-grid"><div><p class="eyebrow">'+e(t('Thời tiết & phương tiện','Weather and your ride'))+'</p><h2>'+e(t('Mỗi điều kiện đỗ xe cần một cách chuẩn bị.','Different parking conditions call for different preparation.'))+'</h2>'+link('/knowledge',t('Xem cẩm nang','Read the knowledge hub'),'outline')+'</div><div class="weather-list">'+
      iconLabel('cloud',t('Mưa lớn và bùn đất','Heavy rain and mud'),t('Khi chọn phụ kiện, hãy xem xét vị trí đỗ, mức độ che chắn và việc cất giữ sau khi dùng.','Consider parking location, shelter, and storage after use when choosing accessories.'))+
      iconLabel('location',t('Vị trí có nguy cơ ngập','Flood-prone parking'),t('Ghi lại kích thước xe, không gian đỗ và lối tiếp cận trước khi tìm giải pháp.','Record vehicle dimensions, parking space, and access before looking for a solution.'))+'</div></div></section>'+
      '<section class="wrap section"><div class="section-head"><div><p class="eyebrow">'+e(l('products'))+'</p><h2>'+e(t('Tìm phiên bản của bạn','Find your version'))+'</h2></div>'+link('/compare',l('compare'),'outline')+'</div>'+gallery(state.products.slice(0,6))+'</section>'+
      '<section class="technology-band"><div class="wrap section"><div class="section-head"><div><p class="eyebrow">FLOODGUARD</p><h2>'+e(t('Tìm hiểu thiết kế','Inside the design'))+'</h2></div>'+link('/how-it-works',t('Xem cấu tạo & thử nghiệm','See design and testing'),'outline')+'</div>'+technology()+'</div></section>'+
      sizeBanner()+
      '<section class="wrap section development-section"><p class="eyebrow">'+e(t('Hành trình phát triển','Product development'))+'</p><h2>'+e(t('Từ thiết kế đến thử nghiệm','From design to validation'))+'</h2><div class="development-grid">'+
      iconLabel('bag',t('Tiện dụng khi cất giữ','Practical storage'),t('ARK hướng đến thiết kế gọn và thuận tiện khi cất giữ.','ARK aims for a design that is practical to store.'))+
      iconLabel('layers',t('Hướng đến tái sử dụng','Designed with reuse in mind'),t('Khả năng tháo lắp và tái sử dụng là mục tiêu phát triển.','Assembly and reusability are development goals.'))+
      iconLabel('shield',t('Kiểm chứng trước khi công bố','Validation before publication'),t('Các kết quả thử nghiệm và hướng dẫn sử dụng sẽ được công bố khi được xác nhận.','Test results and usage guides will be published once confirmed.'))+'</div></section>'+finalBanner();
  }
  const matches = (item,q) => !q || (item.sku+' '+item.title+' '+item.line+' '+item.version+' '+item.description_vi+' '+item.description_en).toLocaleLowerCase().includes(q.trim().toLocaleLowerCase());
  function filterProducts(data) {
    const items = state.products.filter(item => matches(item,data.q) &&
      (!data.line || item.line===data.line) && (!data.size || item.version===data.size) &&
      (!data.min || item.price !== null && item.price >= Number(data.min)) &&
      (!data.max || item.price !== null && item.price <= Number(data.max)));
    const sort = {
      name: (a,b)=>a.title.localeCompare(b.title), 'price-asc':(a,b)=>(a.price ?? Infinity)-(b.price ?? Infinity),
      'price-desc':(a,b)=>b.price===null&&a.price!==null?-1:a.price===null&&b.price!==null?1:(b.price ?? 0)-(a.price ?? 0)
    }[data.sort];
    if (sort) items.sort(sort);
    return items;
  }
  function shop(line) {
    const data = { ...state.shop, ...(line?{line}:{}), q:state.shop.q || '' };
    const items = filterProducts(data);
    const lineOptions = [['',t('Tất cả dòng','All lines')],['floodguard','FLOODGUARD'],['daily-kit','DAILY KIT']];
    const sizes = [['',t('Tất cả phiên bản','All variants')],...['S','M','L','Basic','Plus','Premium'].map(size=>[size,size])];
    const sorts = [['',t('Mặc định','Default')],['name',t('Theo tên','Name')],['price-asc',t('Giá thấp đến cao','Price low to high')],['price-desc',t('Giá cao đến thấp','Price high to low')]];
    const asLine = line === 'floodguard' ? l('floodguard') : l('daily');
    const description = line === 'floodguard'?t('Thiết kế bao che đề xuất cho xe máy và xe máy điện khi đang đỗ.','A proposed enclosure for parked motorcycles and electric motorbikes.'):line?t('Dòng phụ kiện hỗ trợ người đi xe trong điều kiện thời tiết hằng ngày.','Accessories for everyday riding conditions.'):t('Khám phá sáu phiên bản thuộc hai dòng sản phẩm ARK.','Explore six variants across two ARK product lines.');
    return heading(line?'ARK / '+l('products'):'ARK',line?asLine:l('products'),description)+
      '<section class="wrap content-section shop-grid"><aside class="shop-filters"><h2>'+icon('sort')+e(t('Bộ lọc','Filters'))+'</h2>'+
      form('shop','<div class="filter-fields">'+field('q',l('search'),{value:data.q,required:false,placeholder:t('Tên sản phẩm hoặc SKU','Product name or SKU')})+
      (line?'':select('line',t('Dòng sản phẩm','Product line'),lineOptions,data.line))+select('size',t('Phiên bản','Variant'),sizes,data.size)+
      field('min',t('Giá từ (₫)','Minimum price (₫)'),{type:'number',min:0,value:data.min,required:false})+
      field('max',t('Giá đến (₫)','Maximum price (₫)'),{type:'number',min:0,value:data.max,required:false})+select('sort',t('Sắp xếp','Sort by'),sorts,data.sort)+'</div>',t('Áp dụng','Apply'))+
      button(t('Xóa bộ lọc','Clear filters'),'reset-shop','text')+'</aside><div><div class="shop-head"><p>'+items.length+' '+e(t('sản phẩm','products'))+'</p>'+link('/compare',l('compare')+' ('+state.comparison.length+')','outline')+'</div>'+
      (items.length?gallery(items):empty(t('Không tìm thấy sản phẩm','No products found'),t('Thử tìm theo tên, SKU hoặc thay đổi bộ lọc.','Try a name or SKU, or change your filters.')))+(line==='floodguard'?'<div class="inline-cta">'+link('/size-finder',t('Tìm kích cỡ cho xe','Find my size'))+link('/how-it-works',l('how'),'outline')+'</div>':'')+'</div></section>'+(!line?recommend(): '');
  }
  function recommend() {
    const data = state.recommendation || {};
    const need = data.need === 'daily' ? 'daily-kit' : data.need === 'flood' ? 'floodguard' : data.parking === 'exposed' ? 'floodguard' : 'daily-kit';
    const set = state.products.filter(item=>item.line===need && (!data.budget || item.price !== null && item.price <= data.budget));
    const unknown = data.budget && state.products.some(item=>item.line===need && item.price===null);
    return '<section class="wrap section recommendations" id="recommendations"><div class="surface"><h2>'+e(t('Gợi ý theo nhu cầu','Find a product for your needs'))+'</h2>'+
      form('recommend','<div class="form-grid">'+select('need',t('Nhu cầu','Use case'),[['unsure',t('Đang tìm hiểu','Exploring')],['flood',t('Xe đỗ ở nơi có nguy cơ ngập','Flood-prone parking')],['daily',t('Sử dụng hằng ngày','Everyday riding')]],data.need)+
      select('vehicle',t('Loại xe','Vehicle type'),options(vehicleKinds),data.vehicle)+
      select('parking',t('Điều kiện đỗ','Parking conditions'),[['unsure',t('Chưa xác định','Undecided')],['exposed',t('Vị trí có nguy cơ ngập','Flood-prone location')],['covered',t('Vị trí có che chắn','Sheltered location')]],data.parking)+
      field('budget',t('Ngân sách tối đa (₫)','Maximum budget (₫)'),{type:'number',required:false,min:1,value:data.budget})+'</div>',t('Xem gợi ý','See suggestions'))+
      (state.recommendation?'<div class="recommend-result" aria-live="polite"><h3>'+e(need==='floodguard'?'FLOODGUARD':'DAILY KIT')+'</h3>'+
      '<p>'+e(need==='floodguard'?t('Dòng thiết kế cho xe đang đỗ ở nơi có nguy cơ ngập. Hãy đối chiếu số đo của xe để xác định phiên bản.','This line is designed for parked vehicles in flood-prone locations. Check your vehicle measurements to determine a variant.'):
      t('Dòng phụ kiện hướng đến điều kiện thời tiết hằng ngày. Xem thông tin từng phiên bản khi có dữ liệu cập nhật.','This line is intended for everyday weather. Check individual variants for current information.'))+'</p>'+
      (unknown?'<p class="muted">'+e(t('Một số phiên bản đang chờ giá nên chưa thể đối chiếu với ngân sách.','Some variants are awaiting prices and cannot be matched to your budget yet.'))+'</p>':'')+
      (set.length?'<ul>'+set.map(item=>'<li><a href="'+productPath(item.sku)+'">'+e(item.title)+'</a>'+ (item.price?' · '+e(money(item.price)):'')+'</li>').join('')+'</ul>':
      '<p class="muted">'+e(t('Chưa có phiên bản mẫu nào khớp với mức giá đã nhập.','No sample prices match your budget.'))+'</p>')+
      (need==='floodguard'?link('/size-finder',t('Đối chiếu kích cỡ xe','Check vehicle fit'),'outline'):'')+'</div>':'')+'</div></section>';
  }
  function detail(item) {
    if (!item) return notFound();
    const peers = state.products.filter(x=>x.line===item.line && x.sku!==item.sku);
    const description = idx() ? item.description_en : item.description_vi;
    const specs = idx() ? item.specs_en : item.specs_vi;
    const images = item.images;
    const i = Math.min(state.photo,Math.max(images.length-1,0));
    const contentRows = [
      [t('Thông số và vật liệu','Specifications and materials'),specs || l('verify')],
      [t('Hướng dẫn lắp đặt','Installation'),content('guide.installation') || t('Đang chờ hướng dẫn kỹ thuật được xác nhận.','Awaiting confirmed technical instructions.')],
      [t('Thông tin an toàn','Safety information'),content('policy.safety') || t('Thiết kế FLOODGUARD dành cho xe đang đỗ. Các mức hiệu quả dự kiến đang chờ thử nghiệm.','FLOODGUARD is designed for parked vehicles. Performance is pending testing.')],
      [t('Bảo hành','Warranty'),content('policy.warranty') || t('Bản nháp chính sách đang chờ phê duyệt.','Draft policy pending approval.')],
      [t('Giao hàng','Delivery'),content('policy.shipping') || t('Thông tin giao hàng đang chờ xác nhận.','Delivery information is pending confirmation.')]
    ];
    return '<section class="wrap content-section"><nav class="breadcrumbs" aria-label="'+e(t('Đường dẫn','Breadcrumb'))+'"><a href="/">'+e(l('home'))+'</a><span>/</span><a href="/products">'+e(l('products'))+'</a><span>/</span><span>'+e(item.title)+'</span></nav>'+
      '<div class="detail-grid"><div><div class="detail-photo">'+(images.length?image(images[i],item.title,'width="656" height="496"')+iconButton('expand',t('Phóng to ảnh','Enlarge image'),'zoom'):imagePending())+'</div>'+
      (item.line==='floodguard'?'<div class="product-visual-actions"><button type="button" class="btn outline" data-action="model">'+icon('cube')+e(t('Xem mô hình 3D','View 3D model'))+'</button></div>':'')+
      (images.length>1?'<div class="thumbnails">'+images.map((src,n)=>'<button type="button" aria-label="'+e(t('Ảnh ','Image ')+(n+1))+'" data-action="photo" data-index="'+n+'" aria-pressed="'+(i===n)+'">'+image(src,'')+'</button>').join('')+'</div>':'')+'</div>'+
      '<div class="detail-copy"><p class="eyebrow">'+e(item.line==='floodguard'?l('floodguard'):l('daily'))+'</p><h1>'+e(item.title)+'</h1><span class="pill">'+e(status(item))+'</span><p class="detail-price">'+e(item.price?money(item.price):l('pending'))+'</p><p class="lede">'+e(description)+'</p>'+
      '<p class="variant-label">'+e(t('Phiên bản','Variant'))+'</p><div class="variants">'+[item,...peers].map(x=>'<a href="'+productPath(x.sku)+'"'+(x.sku===item.sku?' aria-current="page"':'')+'>'+e(x.version)+'</a>').join('')+'</div>'+
      (item.status==='active'?'<p class="muted">'+e(t('Tồn kho: ','Stock: ')+item.quantity)+'</p>':'')+
      '<div class="detail-actions">'+(item.purchasable?button(l('add'),'add-cart','primary','data-sku="'+e(item.sku)+'"')+button(t('Thử mua hàng','Try checkout'),'buy','outline','data-sku="'+e(item.sku)+'"'):
      item.line==='floodguard'?link('/size-finder',t('Tìm kích cỡ cho xe','Find my size')):link('/support',t('Hỏi về sản phẩm','Ask about this product')))+
      iconButton('heart',l('wishlist'),'wishlist','data-sku="'+e(item.sku)+'" aria-pressed="'+state.wishlist.includes(item.sku)+'"')+
      iconButton('comparison',l('compare'),'compare','data-sku="'+e(item.sku)+'" aria-pressed="'+state.comparison.includes(item.sku)+'"')+'</div></div></div>'+
      '<div class="detail-more"><div><h2>'+e(t('Thông số sản phẩm','Product specifications'))+'</h2><dl class="definition"><div><dt>SKU</dt><dd>'+e(item.sku)+'</dd></div><div><dt>'+e(t('Giới hạn kích thước xe (D × R × C)','Vehicle fit limit (L × W × H)'))+'</dt><dd>'+e(dim(item))+'</dd></div><div><dt>'+e(t('Kích thước bao bên ngoài','Outer product dimensions'))+'</dt><dd>'+e(outer(item))+'</dd></div><div><dt>'+e(l('status'))+'</dt><dd>'+e(status(item))+'</dd></div></dl></div>'+
      '<div class="stack">'+contentRows.map(([title,value])=>'<details><summary>'+e(title)+'</summary><p>'+htmlText(value)+'</p></details>').join('')+'<details><summary>FAQ</summary><p>'+e(t('Xem thông tin về đặt hàng, bảo hành và tình trạng kiểm chứng tại Trung tâm hỗ trợ.','See ordering, warranty, and validation questions in the Support Center.'))+'</p><a href="/support">'+e(l('support'))+'</a></details></div></div></section>'+
      (peers.length?'<section class="wrap section related"><div class="section-head"><h2>'+e(t('Phiên bản liên quan','Related variants'))+'</h2></div>'+gallery(peers)+'</section>':'');
  }
  function compare() {
    const items = state.comparison.map(sku=>state.products.find(x=>x.sku===sku)).filter(Boolean);
    const rows = [
      [l('status'), item=>status(item)], [t('Giá','Price'),item=>item.price?money(item.price):l('pending')],
      [t('Tồn kho','Stock'),item=>item.status==='active'?String(item.quantity):l('noData')],
      [t('Giới hạn kích thước xe','Vehicle fit limit'),dim], [t('Mô tả','Description'),item=>idx()?item.description_en:item.description_vi]
    ];
    return heading('ARK',l('compare'),t('Chọn tối đa ba phiên bản để đối chiếu.','Select up to three variants to compare.'))+'<section class="wrap content-section">'+
      (items.length?'<div class="table-wrap"><table><thead><tr><th scope="col">'+e(l('products'))+'</th>'+items.map(item=>'<th scope="col"><a href="'+productPath(item.sku)+'">'+e(item.title)+'</a>'+button(l('remove'),'compare','text','data-sku="'+e(item.sku)+'"')+'</th>').join('')+'</tr></thead><tbody>'+
      rows.map(([label,get])=>'<tr><th scope="row">'+e(label)+'</th>'+items.map(item=>'<td>'+e(get(item))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+link('/products',t('Chọn thêm sản phẩm','Browse products'),'outline'):
      empty(t('Chưa có sản phẩm để so sánh','Nothing to compare yet'),t('Dùng nút So sánh trên sản phẩm để thêm phiên bản.','Use the Compare button on products to add variants.'),link('/products',l('products'))))+'</section>';
  }
  function wishlist() {
    const items = state.wishlist.map(sku=>state.products.find(x=>x.sku===sku)).filter(Boolean);
    return heading('ARK',l('wishlist'))+'<section class="wrap content-section">'+(items.length?gallery(items):empty(t('Chưa có sản phẩm yêu thích','Your wishlist is empty'),t('Lưu lại phiên bản bạn muốn xem sau.','Save variants to come back to later.'),link('/products',l('products'))))+'</section>';
  }
  function technology() {
    const chosen = parts[state.part];
    return '<div class="tech-grid"><figure>'+image(photo,t('Ảnh thiết kế FLOODGUARD minh họa các nhóm cấu tạo','FLOODGUARD design reference'),'loading="lazy" width="656" height="496"')+
      '<figcaption>'+e(t('Ảnh thiết kế FLOODGUARD','FLOODGUARD design image'))+'</figcaption></figure><div class="tech-panel"><div class="parts" aria-label="'+e(t('Bộ phận FLOODGUARD','FLOODGUARD components'))+'">'+
      parts.map((part,i)=>button(t(part[0],part[1]),'part','outline','data-index="'+i+'" aria-pressed="'+(i===state.part)+'"')).join('')+'</div><div class="part-description" aria-live="polite"><strong>'+e(t(chosen[0],chosen[1]))+'</strong><p>'+e(t(chosen[2],chosen[3]))+'</p></div></div></div>';
  }
  function how() {
    const guide = content('guide.installation');
    return heading('FLOODGUARD',t('Cấu tạo và kiểm chứng','Design and validation'),t('Khám phá từng bộ phận trong thiết kế đề xuất.','Explore the components of the proposed design.'))+
      '<section class="wrap content-section">'+technology()+'</section><section class="wrap section"><div class="section-head"><h2>'+e(t('Trạng thái thử nghiệm','Testing and validation status'))+'</h2></div>'+
      '<dl class="definition">'+trials.map(([key,vi,en])=>'<div><dt>'+e(t(vi,en))+'</dt><dd>'+e(content('test.'+key)||l('testPending'))+'</dd></div>').join('')+'</dl></section><section class="wrap section"><h2>'+e(t('Hướng dẫn sử dụng','How to use'))+'</h2><p class="lede">'+htmlText(guide || t('ARK sẽ công bố quy trình sử dụng khi tài liệu kỹ thuật đã được xác nhận.','ARK will publish usage steps once technical documentation is confirmed.'))+'</p>'+link('/support',l('support'),'outline')+'</section>';
  }
  function finder() {
    const step = state.step;
    const data = state.sizeData;
    const names = [t('Loại xe','Vehicle type'),t('Thông tin xe','Measurements'),t('Điều kiện đỗ','Parking'),t('Kết quả','Result')];
    let fields;
    if (step===0) fields = '<div class="choice-grid">'+vehicleKinds.map(([value,vi,en])=>'<label><input type="radio" name="vehicle" value="'+value+'" required '+(data.vehicle===value?'checked':'')+'><span>'+e(t(vi,en))+'</span></label>').join('')+'</div>';
    if (step===1) fields = '<div class="form-grid">'+field('brand',t('Hãng xe','Brand'),{value:data.brand,required:false,max:90})+field('model',t('Mẫu xe','Model'),{value:data.model,required:false,max:90})+'</div><div class="form-grid three">'+['length','width','height'].map(name=>field(name,l(name),{type:'number',min:1,max:10000,value:data[name],required:false})).join('')+'</div>';
    if (step===2) fields = field('parking',t('Vị trí đỗ','Parking location'),{value:data.parking,required:false,max:120})+field('space',t('Không gian đỗ','Parking space'),{value:data.space,required:false,max:120})+field('access',t('Giới hạn lối vào','Access restrictions'),{value:data.access,required:false,max:120})+'<p class="muted">'+e(t('Thông tin nơi đỗ giúp bạn tự rà soát vị trí lắp đặt. Kết quả bên dưới chỉ đối chiếu kích thước xe.','Parking details help you review where the product would go. The result compares vehicle dimensions only.'))+'</p>';
    if (step===3) {
      const result = state.sizeResult;
      const reasons = {
        'missing-measurements':t('Hãy đo đủ chiều dài, chiều rộng và chiều cao của xe.','Provide the full length, width, and height of the vehicle.'),
        'missing-product-data':t('Chưa có số đo mẫu cho FLOODGUARD.','There are no sample FLOODGUARD measurements yet.'),
        'no-match':t('Kích thước đã nhập vượt giới hạn của các phiên bản mẫu.','The measurements exceed the limits of the sample variants.')
      };
      fields = result?.result ? '<div class="size-result"><p class="eyebrow">'+e(t('Kích cỡ đề xuất','Recommended size'))+'</p><h2>'+e(result.result.title)+'</h2><p>'+e(t('Kích cỡ nhỏ nhất trong dữ liệu mẫu đáp ứng ba số đo xe.','The smallest sample size that accommodates all three vehicle measurements.'))+'</p><p>'+e(t('Giới hạn xe: ','Vehicle fit limit: ')+dim(result.result))+'</p><p>'+e(t('Kích thước bao: ','Outer dimensions: ')+outer(result.result))+'</p><p>'+e(t('Kết quả này minh họa cách lọc theo số đo, không dùng để chọn kích cỡ sản phẩm thật.','This result illustrates how sizing works and should not be used to choose an actual product.'))+'</p>'+link(productPath(result.result.sku),l('details'))+'</div>':
        '<div class="notice"><strong>'+e(t('Chưa thể xác nhận kích cỡ','Unable to confirm size'))+'</strong><p>'+e(reasons[result?.reason] || l('noData'))+'</p></div>';
    }
    return heading('FLOODGUARD',l('finder'),t('Thử đối chiếu kích thước xe với số đo FLOODGUARD mẫu.','Try comparing vehicle dimensions with sample FLOODGUARD fit limits.'))+
      '<section class="wrap content-section"><div class="wizard surface"><ol class="wizard-progress">'+names.map((name,i)=>'<li'+(step===i?' aria-current="step"':'')+' class="'+(i<step?'complete':'')+'"><span>'+(i+1)+'</span>'+e(name)+'</li>').join('')+'</ol><h2>'+e(names[step])+'</h2>'+
      (step===3?fields:form('finder',fields,step===2?t('Xem kết quả','See result'):l('next')))+(step>0?button(l('back'),'finder-back','text'):'')+
      (step===3?button(t('Bắt đầu lại','Start over'),'finder-reset','text'):'')+'</div></section>';
  }
  function about() {
    const blocks = [
      [t('Câu chuyện ARK','Our story'),t('Lấy cảm hứng từ con tàu Noah, ARK chọn sự bảo vệ trước thời tiết khắc nghiệt làm điểm xuất phát cho thiết kế của mình.','Inspired by Noah’s Ark, the brand takes protection in challenging weather as its design starting point.')],
      [t('Sứ mệnh','Mission'),t('Phát triển giải pháp giúp người đi xe máy và xe máy điện chuẩn bị trước mưa, bùn đất và nguy cơ ngập.','Develop solutions that help motorcycle and electric motorbike owners prepare for rain, mud, and flooding risk.')],
      [t('Cam kết phát triển','Development commitment'),t('Công bố thông số và kết quả thử nghiệm theo dữ liệu đã xác nhận.','Publish specifications and test results as data is verified.')],
      [t('Định hướng dài hạn','Long-term direction'),t('ARK tập trung tại Đà Nẵng giai đoạn 2027–2031. Từ năm 2032, ARK xem xét mở rộng dựa trên nhu cầu, hiệu quả kinh doanh và năng lực vận hành.','ARK focuses on Da Nang from 2027 to 2031. From 2032, expansion will be considered based on demand, business performance, and operational capacity.')]
    ];
    return heading('LEAD PROTECTION, DRIVE GROWTH',l('about'),t('Giải pháp dành cho xe máy và xe máy điện trước điều kiện thời tiết.','Solutions that help two-wheeler owners prepare for weather.'))+
      '<section class="wrap content-section about-grid"><div class="brand-art">'+image('/assets/ark-logo.png','ARK · Lead Protection, Drive Growth','width="636" height="476"')+'</div><div class="text-stack">'+blocks.map(([title,body])=>'<article><h2>'+e(title)+'</h2><p>'+e(body)+'</p></article>').join('')+'</div></section>'+finalBanner();
  }
  function knowledge() {
    const q = (state.knowledge.q || '').toLocaleLowerCase().trim();
    const tags = options(library);
    const custom = state.content.filter(row=>row.key.startsWith('article.')&&row.key.endsWith('.title')).map(row=>{
      const slug = row.key.split('.')[1];
      const title = content(row.key);
      return ['ark','Từ ARK','From ARK',title,title,content('article.'+slug+'.body'),content('article.'+slug+'.body')];
    });
    const current = state.knowledge.tag || '';
    const records = [...library,...custom].filter(row=>(!current || row[0]===current) && (!q || row.slice(1).join(' ').toLocaleLowerCase().includes(q)));
    return heading('ARK',t('Cẩm nang thời tiết và phương tiện','Weather and vehicle knowledge'),t('Tìm thông tin chuẩn bị mùa mưa, điều kiện đỗ và tài liệu sản phẩm.','Explore rainy-season preparation, parking considerations, and product information.'))+
      '<section class="wrap content-section"><div class="knowledge-toolbar">'+form('knowledge','<div class="form-grid">'+field('q',l('search'),{value:state.knowledge.q,required:false})+
      select('tag',t('Chủ đề','Topic'),[['',t('Tất cả chủ đề','All topics')],...tags,...(custom.length?[['ark',t('Từ ARK','From ARK')]]:[])],current)+'</div>',l('search'))+
      '<aside class="weather-status">'+icon('cloud')+'<div><strong>'+e(t('Thời tiết Đà Nẵng','Da Nang weather'))+'</strong><p>'+e(t('Dữ liệu thời tiết hiện chưa khả dụng.','Weather data is currently unavailable.'))+'</p></div></aside></div>'+
      (records.length?'<div class="articles">'+records.map(row=>'<article class="surface"><p class="eyebrow">'+e(t(row[1],row[2]))+'</p><h2>'+e(t(row[3],row[4]))+'</h2><p>'+htmlText(t(row[5],row[6]))+'</p></article>').join('')+'</div>':empty(t('Không có bài phù hợp','No matching articles'),t('Thử từ khóa hoặc chủ đề khác.','Try a different keyword or topic.')))+'</section>';
  }
  function support() {
    const extraFaq = state.content.filter(row=>row.key.startsWith('faq.')&&row.key.endsWith('.title')).map(row=>[content(row.key),content(row.key.replace(/title$/,'body'))]);
    const faqs = [
      [t('ARK đã mở bán chưa?','Is ARK taking orders?'),t('Giá và tồn kho trên bản demo dùng để minh họa thao tác mua sắm.','Prices and stock on this demo illustrate the shopping experience.')],
      [t('FLOODGUARD đã được thử nghiệm chưa?','Has FLOODGUARD been tested?'),t('Xem trạng thái cập nhật cho từng hạng mục trên trang Cấu tạo.','See the status for each test on the design and validation page.')],
      [t('Tôi tìm kích cỡ bằng cách nào?','How do I find the right size?'),t('Nhập kích thước xe vào công cụ Tìm kích cỡ để thử đối chiếu với số đo mẫu.','Enter vehicle dimensions to try the finder with sample fit limits.')],
      ...extraFaq
    ];
    const user = state.user;
    const ticket = state.tracked;
    return heading('ARK',t('Trung tâm hỗ trợ','Support center'),t('Thử gửi yêu cầu và theo dõi phản hồi bằng thông tin mẫu.','Try submitting a request and tracking a reply with sample information.'))+
      '<section class="wrap content-section two-col"><div class="surface"><h2>'+e(t('Gửi yêu cầu hỗ trợ','Contact support'))+'</h2>'+form('ticket',
      select('kind',t('Loại yêu cầu','Request type'),options(supportKinds))+field('name',l('name'),{value:user?.name,min:2,max:90,autocomplete:'name'})+
      field('email',l('email'),{type:'email',value:user?.email,autocomplete:'email'})+(user?field('orderId',t('Mã đơn hàng (nếu có)','Order ID (optional)'),{value:new URLSearchParams(location.search).get('order') || '',required:false,min:32,max:32}):'')+field('subject',t('Tiêu đề','Subject'),{min:3,max:160})+
      textarea('body',l('message')),l('submit'))+(state.ticketId?'<div class="notice"><strong>'+e(t('Đã lưu yêu cầu mẫu','Demo request saved'))+'</strong><p>'+e(t('Mã theo dõi: ','Tracking ID: '))+'<code>'+e(state.ticketId)+'</code></p></div>':'')+'</div>'+
      '<div class="stack"><div class="surface"><h2>'+e(t('Theo dõi yêu cầu','Track a request'))+'</h2>'+form('track-ticket',field('id',t('Mã theo dõi','Tracking ID'),{min:32,max:32,value:state.ticketId})+field('email',l('email'),{type:'email',value:user?.email}),t('Tra cứu','Track'))+
      (ticket?'<div class="notice"><strong>'+e(ticket.subject)+'</strong><p>'+e(ctx.ticketStatus(ticket.status))+'</p>'+(ticket.reply?'<p>'+htmlText(ticket.reply)+'</p>':'')+'</div>':'')+'</div>'+
      '<div><h2>FAQ</h2>'+faqs.map(([question,answer])=>'<details><summary>'+e(question)+'</summary><p>'+htmlText(answer)+'</p></details>').join('')+'</div>'+link('/policies#safety',t('Thông tin an toàn','Product safety'),'outline')+'</div></section>';
  }
  function partners() {
    return heading('ARK B2B',t('Hợp tác cùng ARK','Partner with ARK'),t('Thử biểu mẫu báo giá và hợp tác bằng thông tin mẫu.','Try the quotation and partnership form with sample information.'))+
      '<section class="wrap content-section two-col"><div><h2>'+e(t('Ai có thể hợp tác?','Who can partner?'))+'</h2><div class="partner-list">'+[
        t('Cửa hàng xe máy','Motorcycle stores'),t('Nhà bán lẻ phụ kiện','Accessory retailers'),t('Trường học và bệnh viện','Schools and hospitals'),
        t('Đơn vị quản lý bãi đỗ xe','Parking facilities'),t('Tổ chức và doanh nghiệp','Organizations and businesses')
      ].map(name=>'<div>'+icon('check')+e(name)+'</div>').join('')+'</div></div><div class="surface"><h2>'+e(t('Gửi nhu cầu hợp tác','Submit a partnership inquiry'))+'</h2>'+
      form('inquiry',select('kind',t('Nhu cầu','Inquiry type'),options(inquiryKinds))+field('organization',t('Tên tổ chức','Organization'),{min:2,max:120})+
      '<div class="form-grid">'+field('name',l('name'),{min:2,max:90})+field('phone',l('phone'),{type:'tel',min:8,max:22})+'</div>'+field('email',l('email'),{type:'email'})+textarea('body',l('message')),l('submit'))+
      (state.inquiryId?'<div class="notice">'+e(t('Đã lưu yêu cầu mẫu hợp tác mẫu. Mã tham chiếu: ','Demo inquiry saved. Reference ID: '))+'<code>'+e(state.inquiryId)+'</code></div>':'')+'</div></section>';
  }
  function policies() {
    return heading('ARK',l('policies'),t('Thông tin thương mại và an toàn sản phẩm.','Commerce and product safety information.'))+
      '<section class="wrap content-section policy-list">'+policyNames.map(([key,vi,en])=>{
        const body = content('policy.'+key);
        return '<article class="surface" id="'+key+'"><h2>'+e(t(vi,en))+'</h2>'+(body?'<p>'+htmlText(body)+'</p>':'<span class="pill">'+e(t('Bản nháp','Draft'))+'</span><p>'+e(t('Đang chờ chính sách chính thức của ARK.','Awaiting an official ARK policy.'))+'</p>')+'</article>';
      }).join('')+'</section>';
  }
  const notFound = () => heading('ARK',t('Không tìm thấy trang','Page not found'))+'<div class="wrap content-section">'+link('/',l('home'))+'</div>';
  return { heading, empty, gallery, productMedia, home, shop, detail, compare, wishlist, how, finder, about, knowledge, support, partners, policies, notFound, matches };
}
