import { labels, errors, nav } from './copy.mjs';
import { e, icon, image, iconButton, link, button, field, form } from './ui.mjs?v=care-1';
import { storefront } from './storefront.mjs?v=care-1';
import { business } from './business.mjs?v=care-1';
import { customerCare, filterPolicyCenter } from './customer-care.mjs';
import { policies, policyMeta, policyTitle } from './policy-data.mjs';
import { createDemoApi } from './mock-api.mjs';

let demoStorage;
try { demoStorage = window.sessionStorage; } catch { /* storage is optional */ }
const api = createDemoApi(demoStorage);

const $ = selector => document.querySelector(selector);
const main = $('#main');
const overlay = $('#overlay');
function restore(key,fallback) {
  try {
    const value = key==='lang' ? localStorage.getItem('ark:lang') : demoStorage?.getItem('ark:demo:'+key);
    return JSON.parse(value || 'null') ?? fallback;
  } catch { return fallback; }
}
function persist(key,value) {
  try {
    const data = JSON.stringify(value);
    if (key==='lang') localStorage.setItem('ark:lang',data);
    else demoStorage?.setItem('ark:demo:'+key,data);
  } catch { /* storage may be disabled */ }
}
const state = {
  lang:restore('lang','vi')==='en'?'en':'vi', products:[], content:[], user:null, checkout:false,
  cart:restore('cart',[]), comparison:restore('comparison',[]), wishlist:restore('wishlist',[]),
  shop:{}, knowledge:{}, recommendation:null, sizeData:{}, step:0, sizeResult:null, part:0, photo:0,
  coupon:'', quote:null, delivery:{}, pageData:null
};
for (const key of ['cart','comparison','wishlist']) if (!Array.isArray(state[key])) state[key]=[];
state.cart = state.cart.filter(x=>x && typeof x.sku==='string' && /^[A-Z0-9-]{2,36}$/.test(x.sku) && Number.isSafeInteger(x.quantity) && x.quantity>0&&x.quantity<=50).slice(0,30);
state.comparison = state.comparison.filter(x=>typeof x==='string').slice(0,3);
state.wishlist = state.wishlist.filter(x=>typeof x==='string');
const idx = () => state.lang==='en' ? 1 : 0;
const t = (vi,en) => idx() ? en : vi;
const l = key => labels[key]?.[idx()] || key;
const money = amount => new Intl.NumberFormat(t('vi-VN','en-VN'),{style:'currency',currency:'VND',maximumFractionDigits:0}).format(amount);
const status = product => {
  if (product.status!=='active') return l(product.status);
  return product.quantity ? t('Có hàng mẫu','In demo stock') : l('soldOut');
};
const dim = product => product.fit_verified ? [product.fit_l,product.fit_w,product.fit_h].join(' × ')+' mm' : l('verify');
const outer = item => item.outer_l && item.outer_w && item.outer_h ? [item.outer_l,item.outer_w,item.outer_h].join(' × ')+' mm' : l('verify');
const content = key => state.content.find(x=>x.key===key)?.[state.lang] || '';
const ticketStates = {'new':['Mới','New'],'in-progress':['Đang xử lý','In progress'],'closed':['Đã đóng','Closed']};
const orderStates = { pending:['Chờ xử lý','Pending'],processing:['Đang chuẩn bị','Processing'],shipped:['Đang giao','Shipped'],delivered:['Đã giao','Delivered'],cancelled:['Đã hủy','Cancelled'] };
const paymentStates = { awaiting_collection:['Chờ thu COD (mẫu)','Awaiting demo COD'],collected:['Đã thu COD (mẫu)','Demo COD recorded'],cancelled:['Đã hủy','Cancelled'] };
const ticketStatus = key => ticketStates[key]?.[idx()] || key;
const orderStatus = key => orderStates[key]?.[idx()] || key;
const paymentStatus = key => paymentStates[key]?.[idx()] || key;
const context = { state,t,l,idx,money,status,dim,outer,content,ticketStatus,orderStatus,paymentStatus };
const view = storefront(context);
const biz = business(context,view);
const care = customerCare(context,view);
const defaultDescription = () => t('ARK phát triển FLOODGUARD và DAILY KIT cho xe máy và xe máy điện. Khám phá thiết kế sản phẩm và tìm kích cỡ phù hợp.','ARK develops FLOODGUARD and DAILY KIT for motorcycles and electric motorbikes. Explore the designs and find your fit.');
const routeLabel = () => nav.find(([route])=>route===location.pathname)?.[1]
  || ({'/wishlist':'wishlist','/compare':'compare','/cart':'cart','/checkout':'checkout','/policies':'policies','/account':'account','/admin':'admin'})[location.pathname];
const routes = {
  '/':view.home, '/products':view.shop, '/floodguard':()=>view.shop('floodguard'), '/daily-kit':()=>view.shop('daily-kit'),
  '/size-finder':view.finder, '/how-it-works':view.how, '/about':view.about, '/knowledge':view.knowledge,
  '/partners':care.partners, '/support':care.support, '/policies':care.policyHub, '/compare':view.compare,
  '/wishlist':view.wishlist, '/cart':biz.cart, '/checkout':biz.checkout, '/account':biz.account, '/reset':biz.reset, '/admin':biz.admin
};
const itemOnPage = () => state.products.find(item => '/product/'+item.sku===location.pathname);
let toastTimer;
let revision = 0;
let renderedUrl;
let requestId = null;
let isBusy = false;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove('visible'),4000);
}
const errorText = error => errors[error.message]?.[idx()] || errors['server-error'][idx()];
const navigation = () => nav.map(([route,key])=>'<a href="'+route+'"'+(location.pathname===route?' aria-current="page"':'')+'>'+e(l(key))+'</a>').join('');
function header() {
  const total = state.cart.reduce((sum,item)=>sum+item.quantity,0);
  const iconLink = (path,which,key,extra='') => '<a class="icon-btn" href="'+path+'" title="'+e(l(key))+'" aria-label="'+e(l(key))+'">'+icon(which)+extra+'</a>';
  $('#header').innerHTML = '<div class="announcement"><span></span>'+e(t('Bản demo ARK · Giá và dữ liệu minh họa','ARK demo · Illustrative prices and data'))+'</div>'+
    '<div class="nav-shell"><div class="wrap header-inner"><div class="logo-area">'+iconButton('menu',t('Mở menu','Open menu'),'menu','id="mobile-menu"')+
    '<a class="brand" href="/" aria-label="ARK · '+e(l('home'))+'">'+image('/assets/ark-logo.png','ARK','width="636" height="476"')+'</a></div><nav class="desktop-nav" aria-label="'+e(t('Điều hướng chính','Main navigation'))+'">'+navigation()+'</nav>'+
    '<div class="utilities">'+iconButton('search',l('search'),'search')+'<button class="lang" type="button" data-action="language" aria-label="'+e(t('Switch to English','Chuyển sang tiếng Việt'))+'" lang="'+state.lang+'">'+state.lang.toUpperCase()+'</button>'+
    iconLink('/account','user','account')+iconLink('/wishlist','heart','wishlist')+iconLink('/cart','bag','cart',total?'<span class="cart-count">'+total+'</span>':'')+'</div></div></div>';
}
function footer() {
  const group = (title,links)=>'<div class="footer-group"><h2>'+e(title)+'</h2>'+
    links.map(([path,label])=>'<a href="'+e(path)+'">'+e(label)+'</a>').join('')+'</div>';
  const policyLinks = [
    ['/policies',t(...policyTitle)], ['/policies/warranty',t('Bảo hành','Warranty')], ['/policies/returns',t('Đổi trả và hoàn tiền','Returns and refunds')],
    ['/policies/shipping',t('Vận chuyển','Shipping')], ['/policies/payment',t('Thanh toán và hóa đơn','Payment and billing')],
    ['/policies/privacy',t('Bảo mật','Privacy')], ['/policies/terms',t('Điều khoản sử dụng','Terms of use')],
    ['/policies/safety',t('An toàn sản phẩm','Product safety')]
  ];
  const modelProduct = state.products.find(item=>item.sku==='FG-M') || state.products.find(item=>item.line==='floodguard');
  $('#footer').innerHTML = '<footer class="footer"><div class="wrap footer-grid">'+
    group(t('Khám phá ARK','Explore ARK'),[['/about',l('about')],['/floodguard','ARK FLOODGUARD'],['/daily-kit','ARK DAILY KIT'],
      ...(modelProduct?[['/product/'+modelProduct.sku+'#product-3d',t('Khám phá sản phẩm 3D','Explore the 3D model')]]:[]),
      ['/partners',t('Hợp tác cùng ARK','Partner with ARK')],['/knowledge',l('knowledge')],['/compare',l('compare')]])+
    group(t('Hỗ trợ khách hàng','Customer support'),[['/support',t('Trung tâm hỗ trợ','Support Center')],['/support#order-lookup',t('Tra cứu đơn hàng','Track an order')],
      ['/support#guides',t('Hướng dẫn sử dụng','Product guides')],['/support#warranty-lookup',t('Tra cứu bảo hành','Check warranty')],
      ['/policies/warranty',t('Bảo hành sản phẩm','Product warranty')],['/support#faq','FAQ'],['/size-finder',l('finder')]])+
    group(l('policies'),policyLinks)+
    '<div class="footer-group footer-brand"><h2>'+e(t('Kết nối','Connect'))+'</h2><a href="/" aria-label="ARK">'+
    image('/assets/ark-logo.png','ARK · Lead Protection, Drive Growth','loading="lazy" width="636" height="476"')+
    '</a><a href="/support#contact">'+e(t('Kênh liên hệ ARK','ARK contact channels'))+'</a></div>'+
    '</div><div class="wrap footer-bottom"><span>© ARK</span><span>Lead Protection, Drive Growth.</span><span class="footer-utils">'+
    '<a href="/account">'+e(l('account'))+'</a><a href="/admin">'+e(t('Quản trị demo','Demo admin'))+'</a></span></div></footer>';
}
function render() {
  document.documentElement.lang = state.lang;
  $('.skip').textContent = t('Đến nội dung chính','Skip to main content');
  header();
  const path = location.pathname;
  const run = Object.hasOwn(routes,path) ? routes[path] : null;
  const product = itemOnPage();
  const policy = policies.find(entry=>path==='/policies/'+entry.id);
  main.innerHTML = run ? run() : policy ? care.policyPage(policy) : path.startsWith('/product/') ? view.detail(product) : view.notFound();
  const label = routeLabel();
  const meta = policyMeta(path,state.lang);
  document.title = meta ? meta.title : product ? product.title+' | ARK' : label && label!=='home' ? l(label)+' | ARK' :
    t('ARK · Bảo vệ xe. Sẵn sàng trước thời tiết.','ARK · Protect your ride. Prepare for the weather.');
  $('meta[name="description"]').content = meta?.description || defaultDescription();
  $('meta[property="og:title"]').content = document.title;
  $('meta[property="og:description"]').content = meta?.description || defaultDescription();
  footer();
  renderedUrl = path+location.search;
}
function errorScreen(error) {
  header();
  main.innerHTML = view.heading('ARK',errorText(error))+'<div class="wrap content-section">'+button(t('Tải lại','Reload'),'reload')+'</div>';
  footer();
}
function showOverlay(title,body,kind) {
  if (overlay.open) overlay.close();
  overlay.className = 'overlay-'+kind;
  overlay.setAttribute('aria-label',title);
  overlay.innerHTML = '<div class="dialog-head"><h2>'+e(title)+'</h2>'+iconButton('close',l('close'),'close')+'</div>'+body;
  overlay.showModal();
}
function search() {
  showOverlay(l('search'),form('search',field('q',t('Tên sản phẩm hoặc SKU','Product name or SKU'),{required:false,placeholder:'FLOODGUARD M'}),l('search'))+'<div class="search-results" aria-live="polite"></div>','search');
  overlay.querySelector('input').focus();
  searchResults('');
}
function searchResults(q) {
  const results = (q.trim() ? state.products.filter(item=>view.matches(item,q)) : state.products).slice(0,6);
  overlay.querySelector('.search-results').innerHTML = results.length ? results.map(item=>'<a href="/product/'+e(item.sku)+'"><strong>'+e(item.title)+'</strong><span>'+e(item.price?money(item.price):l('pending'))+'</span></a>').join('') : '<p>'+e(t('Không tìm thấy sản phẩm','No products found'))+'</p>';
}
async function openModel() {
  const loading=t('Đang tải mô hình 3D…','Loading the 3D model…');
  const views = [
    ['hero',t('Góc tổng thể','Overview')],['side',t('Bên hông','Side')],
    ['rear',t('Phía sau','Rear')],['top',t('Từ trên','Top')],
    ['hardware',t('Cận cảnh điểm neo','Anchor close-up')]
  ];
  showOverlay('ARK FLOODGUARD V2 · 3D',
    '<div class="model-viewer"><div class="model-stage" data-state="loading"><p role="status">'+e(loading)+'</p></div>'+
    '<div class="model-bar"><div class="model-presets" role="group" aria-label="'+e(t('Góc nhìn mô hình','Model views'))+'">'+
    views.map(([id,label])=>'<button type="button" class="btn outline" data-model-view="'+id+'" aria-pressed="false" disabled>'+e(label)+'</button>').join('')+
    '<button type="button" class="btn outline" data-model-animation aria-pressed="false" disabled hidden>'+e(t('Xem tách lớp','Play exploded view'))+'</button>'+
    '</div><a class="btn text" href="/models/floodguard-v2.glb" download="ARK_FLOODGUARD-v2-web.glb">'+e(t('Tải tệp .glb','Download .glb'))+'</a></div>'+
    '<p class="model-note">'+e(t('Kéo để xoay, dùng con lăn hoặc chụm hai ngón để thu phóng.','Drag to rotate. Scroll or pinch to zoom.'))+' '+e(t('Mô hình concept minh họa thiết kế.','Concept model for design illustration.'))+'</p></div>','model');
  const panel=overlay.querySelector('.model-viewer');
  const error=t('Trình xem 3D không tải được. Bạn có thể tải tệp .glb bên dưới.','The 3D viewer could not load. You can download the .glb below.');
  let dispose;
  overlay.addEventListener('close',()=>dispose?.(),{once:true});
  try {
    const { mountFloodguardViewer }=await import('./floodguard-viewer.mjs?v=3');
    if (overlay.open && panel.isConnected) {
      dispose=mountFloodguardViewer(panel,{
        error,play:t('Xem tách lớp','Play exploded view'),stop:t('Về lắp ráp','Return to assembled view'),canvas:t('Mô hình FLOODGUARD. Dùng các phím mũi tên để xoay và phím cộng hoặc trừ để thu phóng.','FLOODGUARD model. Use the arrow keys to rotate or plus and minus to zoom.')
      });
    }
  } catch {
    if (panel.isConnected) panel.querySelector('[role=status]').textContent=error;
  }
}
function zoom() {
  const item = itemOnPage();
  const source = item?.images[state.photo];
  if (!source) return;
  showOverlay(item.title,'<div class="zoom-media">'+image(source,item.title)+'</div>','zoom');
}
async function refreshCatalog() {
  const data = await api('catalog');
  state.products = data.products;
  state.checkout = data.checkout;
}
const reloadWishlist = async () => {
  state.wishlist = state.user ? await api('wishlist') : restore('wishlist',[]);
  if (!Array.isArray(state.wishlist)) state.wishlist = [];
};
async function reloadCart(merge = false) {
  if (state.user) {
    if (merge && state.cart.length) {
      state.cart = await api('cart/merge',{items:state.cart});
      persist('cart',[]);
    } else state.cart = await api('cart');
  } else {
    const guest = restore('cart',[]);
    state.cart = Array.isArray(guest) ? guest : [];
  }
}
const getQuote = (coupon = state.coupon) => api('quote',{ items:state.cart, coupon });
async function pageData() {
  const path = location.pathname;
  const q = new URLSearchParams(location.search);
  const tab = q.get('tab');
  const uuid = value => /^[a-f0-9]{32}$/.test(value || '') ? value : null;
  if (path==='/cart' || path==='/checkout') {
    const [quote,addresses] = await Promise.all([
      getQuote(path==='/checkout'?state.coupon:''),
      path==='/checkout' && state.user ? api('addresses') : []
    ]);
    return { quote,addresses };
  }
  if (path==='/account' && state.user) {
    const orderId = uuid(q.get('order'));
    if (tab==='profile') return {};
    if (tab==='addresses') return { addresses:await api('addresses') };
    if (tab==='tickets') return { tickets:await api('tickets') };
    if (orderId) return { order:await api('orders/'+orderId) };
    return { orders:await api('orders') };
  }
  if (path==='/admin' && state.user?.role==='admin') {
    if (tab==='policies') {
      const id = q.get('id');
      if (!id || id==='new') return api('admin/policies');
      return /^[a-z][a-z0-9-]{0,35}$/.test(id) ? api('admin/policies/'+id) : [];
    }
    if (tab==='marketing') return { coupons:await api('admin/coupons') };
    if (['orders','customers'].includes(tab)) {
      const key = uuid(q.get('id'));
      return api('admin/'+tab+(key?'/'+key:''));
    }
    if (['products','inventory','tickets','inquiries','content'].includes(tab)) return api('admin/'+tab);
    return api('admin');
  }
  return null;
}
async function refreshView({ focus = false, scroll = false } = {}) {
  const current = ++revision;
  try {
    const data = await pageData();
    if (current!==revision) return;
    state.pageData = data;
    if (data?.quote) state.quote = data.quote;
    render();
    if (focus) main.focus({preventScroll:true});
    if (scroll) {
      window.scrollTo(0,0);
      const hash = location.hash.slice(1);
      if (hash && location.pathname!=='/reset') {
        const target = document.getElementById(hash);
        target?.scrollIntoView();
        if (focus && target?.hasAttribute('tabindex')) target.focus({preventScroll:true});
      }
    }
  } catch (error) {
    if (current===revision) errorScreen(error);
  }
}
async function go(url) {
  if (overlay.open) overlay.close();
  const path = new URL(url,location.origin);
  if (path.pathname!==location.pathname) state.photo=0;
  history.pushState({},'',path.pathname+path.search+path.hash);
  await refreshView({focus:true,scroll:true});
}
function inputData(form) {
  const result = Object.fromEntries(new FormData(form));
  for (const el of form.querySelectorAll('input[type=number]')) result[el.name] = el.value==='' ? null : Number(el.value);
  for (const el of form.querySelectorAll('input[type=checkbox]')) result[el.name] = el.checked;
  return result;
}
async function modifyCart(sku,change) {
  requestId = null;
  if (state.user) {
    state.cart = await api('cart',{sku,delta:change},'PATCH');
    return;
  }
  const items = state.cart.map(item=>({...item}));
  const item = items.find(row=>row.sku===sku);
  if (change>0) {
    const product = state.products.find(row=>row.sku===sku);
    if (!product?.purchasable || (!item && items.length>=30)) throw new Error('checkout-disabled');
    if ((item?.quantity || 0)+change>Math.min(50,product.quantity)) throw new Error('low-stock');
  }
  if (item) item.quantity += change;
  else if (change>0) items.push({sku,quantity:change});
  state.cart = items.filter(row=>row.quantity>0);
  requestId = null;
  persist('cart',state.cart);
}
async function changeWishlist(sku) {
  const saved = !state.wishlist.includes(sku);
  if (state.user) await api('wishlist',{sku,saved});
  state.wishlist = saved ? [...state.wishlist,sku] : state.wishlist.filter(key=>key!==sku);
  if (!state.user) persist('wishlist',state.wishlist);
  toast(saved?t('Đã lưu vào yêu thích','Saved to wishlist'):t('Đã bỏ yêu thích','Removed from wishlist'));
  render();
}
async function changeLanguage() {
  state.lang = state.lang==='vi' ? 'en' : 'vi';
  persist('lang',state.lang);
  if (overlay.open) overlay.close();
  render();
  $('.lang').focus();
}
async function act(action,el) {
  const { sku,key,index } = el.dataset;
  switch (action) {
    case 'menu': showOverlay(t('Điều hướng','Navigation'),'<nav class="mobile-nav">'+navigation()+'</nav>','menu'); return;
    case 'search': search(); return;
    case 'close': overlay.close(); return;
    case 'language': await changeLanguage(); return;
    case 'reload': location.reload(); return;
    case 'wishlist': await changeWishlist(sku); break;
    case 'compare': {
      const list = state.comparison;
      if (!list.includes(sku) && list.length===3) { toast(t('Chỉ có thể so sánh tối đa ba phiên bản.','Compare up to three variants.')); return; }
      state.comparison = list.includes(sku)?list.filter(x=>x!==sku):[...list,sku];
      persist('comparison',state.comparison);
      toast(list.includes(sku)?t('Đã bỏ khỏi so sánh','Removed from comparison'):t('Đã thêm để so sánh','Added to comparison'));
      render();
      break;
    }
    case 'add-cart':
    case 'buy':
      await refreshCatalog();
      await modifyCart(sku,1);
      toast(t('Đã thêm vào giỏ','Added to cart'));
      if (action==='buy') await go('/checkout'); else render();
      break;
    case 'qty-up':
    case 'qty-down':
    case 'cart-remove':
      await refreshCatalog();
      await modifyCart(sku,action==='qty-up'?1:action==='qty-down'?-1:-50);
      await refreshView();
      break;
    case 'reset-shop': state.shop={}; render(); break;
    case 'part': state.part=Number(index); render(); break;
    case 'photo': state.photo=Number(index); render(); break;
    case 'zoom': zoom(); return;
    case 'model': await openModel(); return;
    case 'finder-back': state.step-=1; render(); main.querySelector('.wizard h2')?.setAttribute('tabindex','-1'); main.querySelector('.wizard h2')?.focus(); return;
    case 'finder-reset': state.step=0; state.sizeData={}; state.sizeResult=null; render(); break;
    case 'demo-access': {
      const enteringFromGuest = !state.user;
      state.user=(await api('auth/demo',{role:key})).user;
      state.delivery={};
      await Promise.all([reloadWishlist(),reloadCart(enteringFromGuest && key==='customer')]);
      if (new URLSearchParams(location.search).get('next')==='checkout') await go('/checkout');
      else await refreshView({focus:true});
      toast(t('Đã mở tài khoản demo','Demo account opened'));
      return;
    }
    case 'logout':
      await api('auth/logout',{});
      state.user=null;
      state.delivery={};
      state.coupon='';
      await Promise.all([reloadWishlist(),reloadCart()]);
      await refreshView();
      toast(t('Đã đăng xuất','Signed out'));
      break;
    case 'address-remove':
      await api('addresses/'+key,{},'DELETE');
      await refreshView();
      break;
    case 'edit-content': {
      const entry = state.pageData?.find(row=>row.key===key);
      if (entry) {
        const form = $('[data-form="admin-content"]');
        for (const field of ['key','vi','en']) form.elements[field].value=entry[field];
        form.elements.key.focus();
      }
      return;
    }
    default: return;
  }
  if (!el.isConnected) {
    const target = [...document.querySelectorAll('button[data-action="'+action+'"]')].find(node=>['sku','key','index'].every(attr=>node.dataset[attr]===el.dataset[attr]));
    (target || main).focus({preventScroll:true});
  }
}
function showCareResult(form,markup) {
  const result = form.nextElementSibling;
  result.innerHTML = markup;
  result.hidden = false;
  result.focus();
}
async function submit(form) {
  const data = inputData(form);
  const kind = form.dataset.form;
  const key = form.dataset.key;
  const saved = () => toast(t('Đã lưu thay đổi','Changes saved'));
  if (kind==='search') {
    state.shop = { q:data.q };
    await go('/products');
  } else if (kind==='shop') {
    if (data.min!==null && data.max!==null && data.min>data.max) throw new Error('invalid-fields');
    state.shop=data;
    render();
  } else if (kind==='recommend') {
    state.recommendation=data;
    state.sizeData={...state.sizeData,vehicle:data.vehicle};
    state.step=0;
    render();
    const result = $('.recommend-result');
    result?.setAttribute('tabindex','-1');
    result?.focus({preventScroll:true});
  } else if (kind==='knowledge') {
    state.knowledge=data;
    render();
  } else if (kind==='finder') {
    Object.assign(state.sizeData,data);
    if (state.step===2) state.sizeResult=await api('size',state.sizeData);
    state.step+=1;
    render();
    main.querySelector('.wizard h2')?.setAttribute('tabindex','-1');
    main.querySelector('.wizard h2')?.focus();
  } else if (kind==='ticket-preview' || kind==='inquiry-preview') {
    const contact = data.contact.trim();
    const phone = contact.replace(/[ .()-]/g,'');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && !/^\+?[0-9]{8,15}$/.test(phone)) throw new Error('contact-invalid');
    if (!data.privacyRead || data.name.trim().length<2 || data.body.trim().length<10 ||
      (kind==='inquiry-preview' && data.organization.trim().length<2)) throw new Error('invalid-fields');
    const photo = data.photo?.name ? data.photo : null;
    if (photo && (!['image/jpeg','image/png','image/webp'].includes(photo.type) || photo.size===0 || photo.size>5*1024*1024)) throw new Error('photo-invalid');
    showCareResult(form,care.requestPreview({...data,contact,photo},kind));
  } else if (['track-ticket','order-lookup','warranty-lookup'].includes(kind)) {
    const row = await api(kind==='track-ticket'?'tickets/track':'orders/track',data);
    showCareResult(form,care.lookupResult(row,kind));
  } else if (kind==='profile' || kind==='address') {
    const result = await api(kind==='address'?'addresses':'profile',data,kind==='address'?'POST':'PATCH');
    if (result.user) state.user = result.user;
    await refreshView();
    saved();
  } else if (kind==='coupon') {
    state.coupon = data.coupon;
    requestId = null;
    await refreshView();
  } else if (kind==='order') {
    requestId ||= Array.from(crypto.getRandomValues(new Uint8Array(20)),x=>x.toString(16).padStart(2,'0')).join('');
    const result = await api('orders',{...data,items:state.cart,coupon:state.coupon,expectedTotal:state.quote.total,requestId});
    await reloadCart();
    state.delivery={};
    state.coupon='';
    requestId=null;
    await refreshCatalog();
    await go('/account?order='+result.id);
    toast(t('Đã tạo đơn hàng mẫu.','Demo order created.'));
  } else if (kind==='admin-policy') {
    const row = await api('admin/policies'+(key?'/'+key:''),data,key?'PATCH':'POST');
    if (!key) await go('/admin?tab=policies&id='+row.id);
    else await refreshView();
    saved();
  } else if (kind.startsWith('admin-')) {
    const paths = { 'admin-product':'products','admin-stock':'inventory','admin-order':'orders','admin-inquiry':'inquiries','admin-ticket':'tickets','admin-content':'content','admin-coupon':'coupons' };
    if (kind==='admin-product') {
      if (!key) data.sku = data.sku.trim().toUpperCase();
      data.images=data.images.split('\n').map(x=>x.trim()).filter(Boolean);
    }
    await api('admin/'+paths[kind]+(key?'/'+key:''),data,key?'PATCH':'POST');
    if (kind==='admin-product' || kind==='admin-stock') await refreshCatalog();
    if (kind==='admin-content') state.content=await api('content');
    if (kind==='admin-product' && !key) await go('/admin?tab=products&id='+data.sku);
    else await refreshView();
    saved();
  }
}
document.addEventListener('click', async event => {
  const element = event.target.closest('a[href],button[data-action]');
  if (!element || event.defaultPrevented) {
    if (event.target===overlay) overlay.close();
    return;
  }
  if (element.tagName==='A') {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button!==0 || element.hasAttribute('download') || element.target==='_blank') return;
    const url = new URL(element.href,location.href);
    if (url.origin!==location.origin || element.getAttribute('href')==='#main' ||
      (!overlay.open && url.pathname===location.pathname && url.search===location.search && url.hash)) return;
    event.preventDefault();
    if (!isBusy) await go(url.href);
    return;
  }
  if (isBusy) return;
  isBusy=true;
  try { await act(element.dataset.action,element); }
  catch (error) { toast(errorText(error)); }
  finally { isBusy=false; }
});
document.addEventListener('submit',async event=>{
  const form = event.target;
  if (!form.matches('[data-form]')) return;
  event.preventDefault();
  if (isBusy) return;
  const submitter = event.submitter;
  if (submitter) submitter.disabled=true;
  isBusy=true;
  const feedback = form.querySelector('.form-error');
  feedback.hidden=true;
  const result = form.nextElementSibling;
  if (result?.classList.contains('care-result')) result.hidden=true;
  try { await submit(form); }
  catch (error) {
    feedback.textContent=errorText(error);
    feedback.hidden=false;
    if (error.message==='cart-changed' && form.dataset.form==='order') {
      await refreshCatalog();
      await refreshView();
      requestId=null;
      toast(errorText(error));
    }
  } finally {
    isBusy=false;
    if (submitter) submitter.disabled=false;
  }
});
document.addEventListener('input',event=>{
  const input = event.target;
  if (input.matches('[data-policy-query], [data-policy-topic]')) filterPolicyCenter(main);
  if (overlay.open && input.closest('[data-form=search]')) searchResults(input.value);
  if (input.closest('[data-form=order]') && ['name','phone','email','address'].includes(input.name)) state.delivery[input.name]=input.value;
});
document.addEventListener('change',event=>{
  const input = event.target;
  if (input.matches('[data-policy-topic]')) filterPolicyCenter(main);
  if (input.name!=='savedAddress') return;
  state.delivery.address = state.pageData?.addresses?.find(row=>row.id===input.value)?.address || '';
  input.form.elements.address.value = state.delivery.address;
});
window.addEventListener('popstate',()=>{
  if (overlay.open) overlay.close();
  if (renderedUrl===location.pathname+location.search) return;
  state.photo=0;
  refreshView({focus:true,scroll:Boolean(location.hash)});
});
async function start() {
  try {
    const [,identity,entries] = await Promise.all([refreshCatalog(),api('auth/me'),api('content')]);
    state.user = identity.user;
    state.content = entries;
    await Promise.all([reloadWishlist(),reloadCart()]);
    await refreshView({scroll:Boolean(location.hash)});
  } catch(error) { errorScreen(error); }
}
start();
