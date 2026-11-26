import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createDemoApi } from '../public/mock-api.mjs';

test('sample catalog and size finder use only illustrative data', async ()=>{
  const api = createDemoApi();
  const {products,checkout} = await api('catalog');
  assert.equal(products.length,6);
  assert.equal(checkout,true);
  assert.equal(products.filter(item=>item.purchasable).length,2);
  assert.equal((await api('size',{length:1950,width:710,height:1150})).result.sku,'FG-M');
  assert.equal((await api('size',{length:2500,width:710,height:1150})).reason,'no-match');
  assert.equal((await api('size',{length:1800})).reason,'missing-measurements');
});

test('sample checkout uses the demo cart, reports the discount, and updates local stock', async ()=>{
  const api = createDemoApi();
  await api('auth/demo',{role:'customer'});
  const cart = await api('cart/merge',{items:[{sku:'FG-S',quantity:1}]});
  const review = await api('quote',{items:cart,coupon:' arkdemo '});
  assert.equal(review.total,765000);
  assert.equal(review.discount,50000);
  await assert.rejects(api('cart',{sku:'FG-M',delta:9},'PATCH'),/low-stock/);
  const payload = {requestId:'demo-order-01',expectedTotal:review.total,coupon:'ARKDEMO',
    name:'Sample customer',email:'demo@example.test',address:'Sample address',phone:'0900000000'};
  const order = await api('orders',payload);
  assert.equal(order.payment,'awaiting_collection');
  assert.equal(order.items[0].sku,'FG-S');
  assert.equal((await api('orders',payload)).id,order.id);
  assert.deepEqual(await api('cart'),[]);
  assert.equal((await api('catalog')).products.find(item=>item.sku==='FG-S').quantity,11);
});

test('demo role, product edits and admin inventory stay in the current browser session', async ()=>{
  const memory = new Map();
  const storage = {getItem:key=>memory.get(key),setItem:(key,value)=>memory.set(key,value)};
  const api = createDemoApi(storage);
  assert.equal((await api('auth/me')).user,null);
  await assert.rejects(api('admin'),/login-required/);
  await api('auth/demo',{role:'admin'});
  assert.equal((await api('admin')).orders,2);
  const items = await api('admin/products');
  const item = items.find(row=>row.sku==='FG-M');
  await api('admin/products/FG-M',{...item,price:910000},'PATCH');
  await api('admin/inventory',{sku:'FG-M',delta:2,reason:'Demo adjustment'});
  assert.equal((await api('admin/inventory')).history[0].delta,2);
  const sameTab = createDemoApi(storage);
  assert.equal((await sameTab('auth/me')).user.role,'admin');
  assert.equal((await sameTab('catalog')).products.find(row=>row.sku==='FG-M').price,910000);
  assert.equal((await createDemoApi()('catalog')).products.find(row=>row.sku==='FG-M').price,990000);
});

test('support and partnership forms create local sample records', async ()=>{
  const api = createDemoApi();
  const sample = {subject:'Sample question',name:'Sample customer',email:'demo@example.test',body:'This is a sample request.',kind:'general'};
  const ticket = await api('tickets',sample);
  assert.equal((await api('tickets/track',{id:ticket.id,email:sample.email})).status,'new');
  const inquiry = await api('inquiries',{...sample,organization:'Sample organization',kind:'quote'});
  await api('auth/demo',{role:'admin'});
  assert.ok((await api('admin/inquiries')).some(row=>row.id===inquiry.id));
  await api('admin/tickets/'+ticket.id,{status:'closed',reply:'Demo reply'},'PATCH');
  assert.equal((await api('tickets/track',{id:ticket.id,email:sample.email})).reply,'Demo reply');
});
