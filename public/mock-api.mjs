import { initialDemo, shippingFee, vehicleSizes } from './mock-data.mjs';
import { managePolicies } from './policy-workflow.mjs';

const storageKey = 'ark:demo:v1';
const timestamp = () => new Date().toISOString().slice(0,19).replace('T',' ');
const makeId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)),byte=>byte.toString(16).padStart(2,'0')).join('');
function reject(code = 'invalid-fields') {
  throw new Error(code);
}
function need(record) {
  if (!record) reject('missing');
  return record;
}
function validAmount(value,min,max) {
  return Number.isInteger(value) && value>=min && value<=max;
}
const transitions = {
  pending:['processing','cancelled'], processing:['shipped','cancelled'],
  shipped:['delivered'], delivered:[], cancelled:[]
};

export function createDemoApi(storage) {
  let demo = structuredClone(initialDemo);
  try {
    const saved = JSON.parse(storage?.getItem(storageKey) || 'null');
    if (saved && Array.isArray(saved.products) && saved.profiles?.customer && Array.isArray(saved.orders)) demo = saved;
  } catch {
    // The sample remains usable when browser storage is unavailable.
  }
  const user = () => demo.profiles[demo.role] || null;
  const product = sku => demo.products.find(item=>item.sku===sku);
  const publicProduct = item => ({
    ...item,
    quantity:item.status==='active'?item.quantity:0,
    purchasable:item.status==='active' && item.price>0 && item.quantity>0
  });
  const auth = () => {
    if (!user()) reject('login-required');
    return user();
  };
  function save() {
    try { storage?.setItem(storageKey,JSON.stringify(demo)); } catch { /* storage is optional */ }
  }
  function quote(data) {
    const items = data.items.map(({sku,quantity})=>{
      const item = product(sku);
      const available = item?.status==='active' && item.price>0;
      return {
        sku,quantity,title:item?.title || sku,price:available?item.price:null,
        issue:!available?'unavailable':quantity>item.quantity?'low-stock':null
      };
    });
    const subtotal = items.reduce((sum,item)=>sum+(item.issue?0:item.price*item.quantity),0);
    const code = data.coupon?.trim().toUpperCase();
    const coupon = demo.coupons.find(item=>item.code===code && item.active);
    const discount = Math.min(subtotal,coupon?.amount || 0);
    const shipping = items.length?shippingFee:0;
    return {items,subtotal,discount,shipping,total:subtotal-discount+shipping,
      couponInvalid:Boolean(code&&!coupon),coupon:coupon?.code || null,
      allowed:items.length>0 && items.every(item=>!item.issue)};
  }
  function recommendSize(data) {
    const measured = [data.length,data.width,data.height];
    if (!measured.every(value=>validAmount(value,1,10000))) return {result:null,reason:'missing-measurements'};
    const sizes = vehicleSizes.flatMap(version=>demo.products.filter(item=>
      item.line==='floodguard' && item.version===version && item.fit_verified && item.status!=='archived'));
    if (!sizes.length) return {result:null,reason:'missing-product-data'};
    const match = sizes.find(item=>[item.fit_l,item.fit_w,item.fit_h].every((limit,index)=>measured[index]<=limit));
    return {result:match?publicProduct(match):null,reason:match?'sample-dimensions':'no-match'};
  }
  function changeCart(sku,quantity) {
    const items = demo.carts[demo.role];
    const row = items.find(entry=>entry.sku===sku);
    if (quantity>0) {
      const entry = need(product(sku));
      if (entry.status!=='active' || !entry.price) reject('checkout-disabled');
      if (!validAmount(quantity,1,Math.min(50,entry.quantity))) reject('low-stock');
      if (row) row.quantity=quantity;
      else if (items.length<30) items.push({sku,quantity});
      else reject('low-stock');
    } else demo.carts[demo.role]=items.filter(entry=>entry.sku!==sku);
  }
  function cart(action,data,method) {
    auth();
    if (method==='PATCH') {
      const quantity = demo.carts[demo.role].find(row=>row.sku===data.sku)?.quantity || 0;
      changeCart(data.sku,quantity+data.delta);
    }
    if (action==='merge') {
      for (const {sku,quantity} of data.items) {
        const item = product(sku);
        if (!item || !publicProduct(item).purchasable) continue;
        const current = demo.carts[demo.role].find(row=>row.sku===sku)?.quantity || 0;
        const merged = Math.min(50,item.quantity,Math.max(quantity,current));
        changeCart(sku,merged);
      }
    }
    return demo.carts[demo.role];
  }
  function stock(sku,delta,reason) {
    const item = need(product(sku));
    if (!Number.isInteger(delta) || delta===0) reject();
    if (item.quantity+delta<0) reject('low-stock');
    item.quantity+=delta;
    demo.history.unshift({sku,delta,reason,created_at:timestamp()});
  }
  function orders(action,data,method) {
    const current = auth();
    const own = demo.orders.filter(order=>order.user_id===current.id);
    if (method==='GET') return action?need(own.find(order=>order.id===action)):own;
    const duplicate = own.find(order=>order.request_id===data.requestId);
    if (duplicate) return duplicate;
    if (data.purchaseTerms!==true) reject('terms-required');
    const result = quote({items:demo.carts[demo.role],coupon:data.coupon});
    if (!result.allowed || result.couponInvalid || result.total!==data.expectedTotal) reject('cart-changed');
    const order = {
      id: makeId(),user_id:current.id,request_id:data.requestId,customer:data.name,
      email:data.email,phone:data.phone,address:data.address,
      status:'pending',payment:'awaiting_collection',method:'cod',channel:'website',
      created_at:timestamp(),total:result.total,subtotal:result.subtotal,
      discount:result.discount,shipping:result.shipping,coupon_code:result.coupon,
      items:result.items.map(({sku,quantity,title,price})=>({sku,quantity,title,price}))
    };
    for (const item of order.items) stock(item.sku,-item.quantity,'Demo order '+order.id.slice(0,8));
    demo.orders.unshift(order);
    demo.carts[demo.role]=[];
    return order;
  }
  function trackOrder(data) {
    const id = data.id?.trim().toLowerCase();
    const email = data.email?.trim().toLowerCase();
    if (!email || !/^(?:[a-f0-9]{8}|[a-f0-9]{32})$/.test(id || '')) reject('lookup-missing');
    const matches = demo.orders.filter(order=>order.id.startsWith(id) && order.email.toLowerCase()===email);
    if (matches.length!==1) reject('lookup-missing');
    const order = matches[0];
    return {id:order.id,status:order.status,items:order.items,deliveredAt:order.delivered_at || null};
  }
  function adminOverview() {
    const paid = demo.orders.filter(order=>order.payment==='collected');
    const revenue = paid.reduce((sum,order)=>sum+order.total,0);
    const open = demo.tickets.filter(ticket=>ticket.status!=='closed');
    const bySku = new Map();
    for (const order of paid) {
      for (const item of order.items) {
        const total = bySku.get(item.sku) || {sku:item.sku,quantity:0,amount:0};
        total.quantity+=item.quantity;
        total.amount+=item.price*item.quantity;
        bySku.set(item.sku,total);
      }
    }
    return {
      revenue,orders:demo.orders.length,average:paid.length?Math.round(revenue/paid.length):0,
      pending:demo.orders.filter(order=>order.status==='pending').length,
      lowStock:demo.products.filter(item=>item.status==='active' && item.quantity<=5).length,
      tickets:open.length,refunds:open.filter(ticket=>ticket.kind==='refund').length,
      salesBySku:[...bySku.values()],channels:paid.length?[{channel:'website',orders:paid.length,amount:revenue}]:[]
    };
  }
  function saveProduct(sku,data) {
    const original = sku?need(product(sku)):null;
    if (!sku && !/^[A-Z0-9-]{2,36}$/.test(data.sku)) reject();
    if (!sku && product(data.sku)) reject('duplicate-sku');
    if (!['floodguard','daily-kit'].includes(data.line) || !['active','development','coming-soon','archived'].includes(data.status)) reject();
    if (data.status==='active' && !validAmount(data.price,1,1000000000)) reject();
    if (data.fit_verified && (data.line!=='floodguard' || ![data.fit_l,data.fit_w,data.fit_h].every(value=>validAmount(value,1,10000)))) reject();
    if (data.images.some(name=>!['/assets/floodguard.jpg','/assets/ark-logo.png','/assets/ark-symbol.png'].includes(name))) reject();
    const entry = {...data,sku:sku || data.sku,quantity:original?.quantity || 0};
    if (original) Object.assign(original,entry);
    else demo.products.push(entry);
    return entry;
  }
  function admin(area,key,data,method) {
    if (auth().role!=='admin') reject('forbidden');
    const write = method!=='GET';
    switch (area) {
      case undefined: return adminOverview();
      case 'products': return write?saveProduct(key,data):demo.products;
      case 'inventory':
        if (write) stock(data.sku,data.delta,data.reason);
        return {stock:demo.products, history:demo.history};
      case 'orders': {
        if (!key) return demo.orders;
        const order = need(demo.orders.find(row=>row.id===key));
        if (!write) return order;
        if (data.status!==order.status && !transitions[order.status].includes(data.status)) reject();
        if (data.status==='cancelled' && order.status!=='cancelled') {
          for (const item of order.items) stock(item.sku,item.quantity,'Demo cancellation '+key.slice(0,8));
          order.payment='cancelled';
        }
        if (data.collected && data.status==='delivered') order.payment='collected';
        if (data.status==='delivered' && order.status!=='delivered') order.delivered_at=new Date().toISOString();
        order.status=data.status;
        return order;
      }
      case 'customers': {
        const customer = demo.profiles.customer;
        if (!key) return [customer];
        if (key!==customer.id) reject('missing');
        return {customer,orders:demo.orders.filter(order=>order.user_id===key),tickets:demo.tickets.filter(ticket=>ticket.user_id===key)};
      }
      case 'tickets':
      case 'inquiries': {
        const list = demo[area];
        if (!write) return list;
        const record = need(list.find(row=>row.id===key));
        record.status=data.status;
        if (area==='tickets') record.reply=data.reply;
        else record.notes=data.notes;
        return record;
      }
      case 'policies': return managePolicies(demo,key,data,method);
      case 'content':
        if (write) {
          demo.content=demo.content.filter(row=>row.key!==data.key);
          demo.content.push({key:data.key,vi:data.vi,en:data.en});
        }
        return demo.content;
      case 'coupons':
        if (write) {
          const code = data.code.trim().toUpperCase();
          if (!/^[A-Z0-9-]{2,40}$/.test(code) || !validAmount(data.amount,1,1000000000)) reject();
          demo.coupons=demo.coupons.filter(row=>row.code!==code);
          demo.coupons.push({...data,code});
        }
        return demo.coupons.map(coupon=>{
          const applied = demo.orders.filter(order=>order.coupon_code===coupon.code && order.status!=='cancelled');
          return {...coupon,uses:applied.length,redeemed:applied.reduce((sum,order)=>sum+order.discount,0)};
        });
      default: reject('missing');
    }
  }

  function handle(path,data,method) {
    const [area,action,key] = path.split('/');
    const read = method==='GET';
    switch (area) {
      case 'catalog': return {products:demo.products.filter(item=>item.status!=='archived').map(publicProduct),checkout:true};
      case 'content': return demo.content;
      case 'size': return recommendSize(data);
      case 'quote': return quote(data);
      case 'auth':
        if (action==='demo') {
          if (!['customer','admin'].includes(data.role)) reject();
          demo.role=data.role;
        } else if (action==='logout') demo.role=null;
        return {user:user()};
      case 'profile': {
        const current = auth();
        current.name=data.name.trim();
        current.phone=data.phone.trim();
        return {user:current};
      }
      case 'addresses': {
        auth();
        if (method==='DELETE') demo.addresses[demo.role]=demo.addresses[demo.role].filter(row=>row.id!==action);
        else if (!read) demo.addresses[demo.role].unshift({id:makeId(),label:data.label,address:data.address});
        return demo.addresses[demo.role];
      }
      case 'wishlist': {
        auth();
        const list = new Set(demo.wishlists[demo.role]);
        if (!read) {
          if (data.saved) list.add(need(product(data.sku)).sku);
          else list.delete(data.sku);
          demo.wishlists[demo.role]=[...list];
        }
        return demo.wishlists[demo.role];
      }
      case 'cart': return cart(action,data,method);
      case 'orders': return action==='track' && !read ? trackOrder(data) : orders(action,data,method);
      case 'tickets':
        if (read) {
          const current = auth();
          return demo.tickets.filter(ticket=>ticket.user_id===current.id);
        }
        if (action==='track') {
          const record = demo.tickets.find(row=>row.id===data.id?.trim().toLowerCase() && row.email.toLowerCase()===data.email?.trim().toLowerCase());
          if (!record) reject('lookup-missing');
          return {subject:record.subject,status:record.status,reply:record.reply};
        }
        return addMessage('tickets',data);
      case 'inquiries': return addMessage('inquiries',data);
      case 'admin': return admin(action,key,data,method);
      default: reject('missing');
    }
  }
  function addMessage(area,data) {
    const id = makeId();
    demo[area].unshift({...data,id,status:'new',created_at:timestamp(),user_id:user()?.id || null,
      order_id:data.orderId || null,reply:'',notes:''});
    return {id};
  }
  return async (path,data,method=data===undefined?'GET':'POST')=>{
    const result = handle(path,data,method);
    if (method!=='GET' && !['quote','size','tickets/track','orders/track'].includes(path)) save();
    return structuredClone(result);
  };
}
