
// This prototype keeps shared state in this browser.
const demoKey = 'eeats-role-demo-v1';
const roleSelect = document.getElementById('roleSelect');
const currentRole = () => roleSelect.value;
const esc = value => { const e = document.createElement('span'); e.textContent = String(value ?? ''); return e.innerHTML; };
const today = () => new Date().toLocaleDateString('en-CA');
let savedDemo = null;
try { savedDemo = JSON.parse(localStorage.getItem(demoKey)); } catch (_) {}
if (savedDemo) {
  if (Array.isArray(savedDemo.foods)) { foods.splice(0, foods.length, ...savedDemo.foods); }
  cart = savedDemo.cart || [];
  orders = savedDemo.orders || [];
}
foods.forEach(f => { if (!Number.isInteger(f.stock)) f.stock = 30; });
// Preserve internal IDs so existing order actions continue to work.
let highestOrderNumber = orders.reduce((max, order) => {
  const match = /^EE-(\d+)$/.exec(order.orderNumber || order.id);
  return match ? Math.max(max, Number(match[1])) : max;
}, 0);
for (const order of [...orders].reverse()) {
  if (order.orderNumber) continue;
  const match = /^EE-(\d+)$/.exec(order.id);
  order.orderNumber = match
    ? `EE-${String(Number(match[1])).padStart(4, '0')}`
    : `EE-${String(++highestOrderNumber).padStart(4, '0')}`;
}
function persistDemo() {
  try { localStorage.setItem(demoKey, JSON.stringify({foods, cart, orders})); } catch (_) { toast('Browser storage is unavailable.'); }
}
const oldPlaceOrder = placeOrder;
placeOrder = function () {
  if (currentRole() !== 'customer') return;
  const totals = new Map();
  for (const item of cart) totals.set(item.id, (totals.get(item.id) || 0) + item.qty);
  for (const [id, qty] of totals) {
    const food = foods.find(f => f.id === id);
    if (!food || !food.available || food.stock < qty) return toast('Insufficient stock. Please update your cart.');
  }
  const previousLength = orders.length;
  oldPlaceOrder();
  if (orders.length > previousLength) { orders[0].day = today(); persistDemo(); }
};
function reorder(id) {
  if (currentRole() !== 'customer') return;
  const order = orders.find(o => o.id === id);
  if (!order) return;
  if (cart.length) return toast('Clear your cart before reordering.');
  cart = order.items.map(i => ({...i})); updateCartCount(); persistDemo(); showPage('cart');
}
const oldDashboard = renderDashboard;
renderDashboard = function () {
  const role = currentRole();
  document.querySelectorAll('.role-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById(role + 'Dash').classList.remove('hidden');
  document.getElementById('dashboardTitle').textContent = ({customer:'Customer dashboard',vendor:'Vendor dashboard',runner:'Runner dashboard',admin:'Administrator dashboard'})[role];
  if (role === 'customer') { document.getElementById('customerOrders').textContent=orders.length; document.getElementById('customerSpent').textContent=money(orders.reduce((sum,o)=>sum+o.total,0)); document.getElementById('customerCart').textContent=cart.reduce((sum,item)=>sum+item.qty,0); return; }
  const sales = orders.filter(o => o.day === today());
  const revenue = sales.reduce((sum,o) => sum + o.items.reduce((n,i)=>n+i.price*i.qty,0),0);
  if (role === 'vendor') {
    document.getElementById('vendorDash').innerHTML = `<div class="stats"><div class="stat"><strong>${sales.length}</strong><small>Orders today</small></div><div class="stat"><strong>${money(revenue)}</strong><small>Food sales today</small></div><div class="stat"><strong>${foods.filter(f=>f.stock<5).length}</strong><small>Low stock items</small></div></div><div class="panel"><h3>Incoming orders</h3>${orders.map(o=>`<div class="summary-line"><span>${esc(o.cafe)} · ${esc(displayOrderNumber(o))} · ${esc(o.status)}</span>${o.status==='Received'?`<button class="secondary" onclick="setVendorStatus('${esc(o.id)}','Preparing')">Start preparing</button>`:o.status==='Preparing'?`<button class="secondary" onclick="setVendorStatus('${esc(o.id)}','Ready for Pickup')">Mark ready</button>`:o.type==='Pickup'&&o.status==='Ready for Pickup'?`<button class="secondary" onclick="setVendorStatus('${esc(o.id)}','Collected')">Mark collected</button>`:''}</div>`).join('')||'<p>No orders yet.</p>'}</div><div class="panel"><h3>Menu and stock</h3><button class="primary" onclick="editFood()">Add menu item</button><div class="table-wrap"><table><tr><th>Food</th><th>Price</th><th>Stock</th><th>Availability</th><th></th></tr>${foods.map(f=>`<tr><td>${esc(f.name)}</td><td>${money(f.price)}</td><td><input type="number" min="0" step="1" value="${f.stock}" style="width:75px" onchange="setStock(${f.id},this.value)"></td><td><label><input type="checkbox" ${f.available?'checked':''} onchange="setAvailable(${f.id},this.checked)"> Available</label></td><td><button class="secondary" onclick="editFood(${f.id})">Edit</button></td></tr>`).join('')}</table></div></div>`;
  }
  if (role === 'runner') {
    const tasks=orders.filter(o=>o.type==='Delivery'&&['Ready for Pickup','Runner Assigned','On the Way'].includes(o.status));
    document.getElementById('runnerDash').innerHTML=`<div class="panel"><h3>Delivery tasks</h3>${tasks.map(o=>`<div class="panel"><strong>${esc(displayOrderNumber(o))}</strong><p>Collect from ${esc(o.cafe)} · ${pinLink(o)}</p><p>${esc(o.details||'')} · ${esc(o.status)}</p>${o.status==='Ready for Pickup'?`<button class="primary" onclick="runnerAction('${esc(o.id)}','accept')">Accept delivery</button>`:o.status==='Runner Assigned'?`<button class="primary" onclick="runnerAction('${esc(o.id)}','start')">Collected · start delivery</button>`:`<button class="primary" onclick="runnerAction('${esc(o.id)}','finish')">Mark delivered</button>`}</div>`).join('')||'<p>No delivery tasks available.</p>'}</div>`;
  }
  if (role === 'admin') {
    const byCafe = {};
    for (const order of sales) byCafe[order.cafe]=(byCafe[order.cafe]||0)+order.items.reduce((n,i)=>n+i.price*i.qty,0);
    document.getElementById('adminDash').innerHTML=`<div class="stats"><div class="stat"><strong>4</strong><small>Demo roles</small></div><div class="stat"><strong>${orders.length}</strong><small>Orders</small></div><div class="stat"><strong>${money(revenue)}</strong><small>Food sales today</small></div></div><div class="notice">This prototype uses shared browser data. It cannot count active users across devices.</div><div class="panel"><h3>Order activity</h3>${orders.map(o=>`<p>${esc(displayOrderNumber(o))} · ${esc(o.cafe)} · ${esc(o.type)} · ${esc(o.status)} · ${money(o.total)}</p>`).join('')||'<p>No orders yet.</p>'}</div><div class="panel"><h3>Stock availability</h3>${foods.map(f=>`<div class="summary-line"><span>${esc(f.name)}</span><span>${f.stock} · ${f.available?'Available':'Unavailable'}</span></div>`).join('')}</div><div class="panel"><h3>Today's food sales by cafeteria</h3>${Object.entries(byCafe).map(([c,v])=>`<div class="summary-line"><span>${esc(c)}</span><strong>${money(v)}</strong></div>`).join('')||'<p>No sales today.</p>'}</div>`;
  }
};
function setVendorStatus(id,status) {
  if(currentRole()!=='vendor')return;
  const o=orders.find(o=>o.id===id); if(!o)return;
  if (!((o.status==='Received'&&status==='Preparing')||(o.status==='Preparing'&&status==='Ready for Pickup')||(o.type==='Pickup'&&o.status==='Ready for Pickup'&&status==='Collected'))) return;
  o.status=status; persistDemo(); renderDashboard();
}
function setStock(id,value){if(currentRole()!=='vendor')return;const f=foods.find(x=>x.id===id),n=Number(value);if(!f||!Number.isInteger(n)||n<0){toast('Enter a valid stock quantity.');renderDashboard();return;}f.stock=n;persistDemo();renderDashboard();renderMenu();}
function setAvailable(id,value){if(currentRole()!=='vendor')return;const f=foods.find(x=>x.id===id);if(!f)return;f.available=value;persistDemo();renderDashboard();renderMenu();}
function editFood(id) {
 if(currentRole() !== 'vendor') return;
 const food = foods.find(item => item.id === id);
 const form = document.getElementById('foodForm');
 form.reset();
 form.elements.foodId.value = food?.id ?? '';
 for (const key of ['name','category','price','stock','desc','img','cal','protein','carbs','fat']) {
   form.elements[key].value = food?.[key] ?? (['cal','protein','carbs','fat'].includes(key) ? 0 : key === 'stock' ? 30 : '');
 }
 form.elements.available.checked = food?.available ?? true;
 document.getElementById('foodDialogTitle').textContent = food ? 'Edit menu item' : 'Add menu item';
 document.getElementById('foodDialog').showModal();
}
document.getElementById('foodForm').addEventListener('submit', event => {
 event.preventDefault();
 if(currentRole() !== 'vendor') return;
 const form = event.currentTarget;
 if(!form.reportValidity()) return;
 const foodId = form.elements.foodId.value;
 const food = foods.find(item => String(item.id) === foodId);
 const values = {name:form.elements.name.value.trim(), category:form.elements.category.value.trim(),
   desc:form.elements.desc.value.trim(), img:form.elements.img.value.trim(), available:form.elements.available.checked};
 if(!values.name || !values.category) { toast('Enter a food name and category.'); return; }
 for(const key of ['price','stock','cal','protein','carbs','fat']) values[key] = Number(form.elements[key].value);
 if(Object.entries(values).some(([key,value]) => ['price','stock','cal','protein','carbs','fat'].includes(key) && (!Number.isFinite(value) || value < 0)) || !Number.isInteger(values.stock)) { toast('Check the price, stock and nutrition values.'); return; }
 if(food) Object.assign(food, values);
 else foods.push({id:Math.max(0,...foods.map(item=>item.id))+1,...values});
 persistDemo(); renderCategories(); renderMenu(); renderDashboard();
 document.getElementById('foodDialog').close();
 toast(food ? 'Menu item updated.' : 'Menu item added.');
});
function runnerAction(id,action){if(currentRole()!=='runner')return;const o=orders.find(x=>x.id===id);if(!o||o.type!=='Delivery')return;if(action==='accept'&&o.status==='Ready for Pickup'){o.status='Runner Assigned';o.runnerAccepted=true;}else if(action==='start'&&o.status==='Runner Assigned'&&o.runnerAccepted)o.status='On the Way';else if(action==='finish'&&o.status==='On the Way'&&o.runnerAccepted)o.status='Delivered';else return;persistDemo();renderDashboard();}
document.addEventListener('click',()=>setTimeout(persistDemo,0));
document.addEventListener('change',()=>setTimeout(persistDemo,0));
renderCategories();renderMenu();updateCartCount();

