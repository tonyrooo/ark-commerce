export const vehicleSizes = ['S', 'M', 'L'];
export const shippingFee = 25000;

export const supportExamples = {
  order: 'a3000000000000000000000000000003',
  deliveredOrder: 'a4000000000000000000000000000004',
  ticket: 'a6000000000000000000000000000006',
  email: 'customer@example.test'
};

const customerId = 'a1000000000000000000000000000001';
const adminId = 'a2000000000000000000000000000002';
const customer = {
  id: customerId, name: 'Khách ARK Demo', email: supportExamples.email, phone: '0900000000',
  role: 'customer', created_at: '2026-11-18 08:00:00'
};
const admin = {
  id: adminId, name: 'ARK Demo', email: 'admin@example.test', phone: '0900000000', role: 'admin'
};
const address = 'Địa chỉ minh họa, Đà Nẵng';
const floodDescription = [
  'Thiết kế bao che đề xuất cho xe máy và xe máy điện khi đang đỗ trong điều kiện có nguy cơ ngập.',
  'A proposed enclosure for parked motorcycles and electric motorbikes in flood-prone conditions.'
];
const dailyDescription = [
  'Dòng phụ kiện hỗ trợ người đi xe trong điều kiện thời tiết hằng ngày. Thành phần đang chờ công bố.',
  'A planned accessory range for everyday riding conditions. Kit contents are pending confirmation.'
];

function sampleProduct(line,version,price,quantity,fit = [],outer = []) {
  const flood = line==='floodguard';
  const [description_vi,description_en] = flood ? floodDescription : dailyDescription;
  const [fit_l=null,fit_w=null,fit_h=null] = fit;
  const [outer_l=null,outer_w=null,outer_h=null] = outer;
  return {
    line,version,sku:(flood?'FG-':'DK-')+version.toUpperCase(),
    title:(flood?'FLOODGUARD ':'DAILY KIT ')+version,description_vi,description_en,
    price,quantity,status:price?'active':flood?'development':'coming-soon',
    fit_verified:fit.length>0,fit_l,fit_w,fit_h,outer_l,outer_w,outer_h,
    specs_vi:'',specs_en:'',images:flood?['/assets/floodguard.jpg']:[]
  };
}
const products = [
  sampleProduct('floodguard','S',790000,12,[1850,700,1150],[2000,800,1250]),
  sampleProduct('floodguard','M',990000,4,[2050,850,1350],[2220,950,1450]),
  sampleProduct('floodguard','L',null,0),
  sampleProduct('daily-kit','Basic',null,0),
  sampleProduct('daily-kit','Plus',null,0),
  sampleProduct('daily-kit','Premium',null,0)
];

function sampleOrder(id,product,status,payment,created_at) {
  return {
    id, user_id:customerId, customer:customer.name, email:customer.email, phone:customer.phone, address,
    status,payment,created_at,shipping:shippingFee,subtotal:product.price,discount:0,total:product.price+shippingFee,
    coupon_code:null,method:'cod',channel:'website',items:[{sku:product.sku,title:product.title,quantity:1,price:product.price}]
  };
}
export const initialDemo = {
  role:null,
  profiles:{customer,admin},
  products,
  orders:[
    sampleOrder(supportExamples.order,products[1],'pending','awaiting_collection','2026-11-24 07:15:00'),
    {...sampleOrder(supportExamples.deliveredOrder,products[0],'delivered','collected','2026-11-20 09:30:00'),delivered_at:'2026-11-21T03:30:00Z'}
  ],
  addresses:{
    customer:[{id:'a5000000000000000000000000000005',label:'Địa chỉ mẫu',address}],
    admin:[]
  },
  tickets:[{
    id:supportExamples.ticket,user_id:customerId,order_id:null,name:customer.name,email:customer.email,
    kind:'general',subject:'Hỏi về kích cỡ FLOODGUARD',body:'Đây là yêu cầu hỗ trợ minh họa.',
    status:'in-progress',reply:'Bạn có thể thử công cụ Tìm kích cỡ với dữ liệu mẫu.',created_at:'2026-11-25 08:15:00'
  }],
  inquiries:[{
    id:'a7000000000000000000000000000007',organization:'Đối tác minh họa',name:'Liên hệ mẫu',
    email:'partner@example.test',phone:'0900000000',kind:'quote',body:'Yêu cầu báo giá mẫu để trình diễn giao diện B2B.',
    status:'new',notes:'',created_at:'2026-11-25 04:30:00'
  }],
  history:[],
  coupons:[{code:'ARKDEMO',amount:50000,active:true}],
  content:[],
  carts:{customer:[],admin:[]},
  wishlists:{customer:[],admin:[]}
};
