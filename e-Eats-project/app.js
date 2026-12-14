

    const foods=[
{id:1,name:"Nasi Lemak",category:"Rice",price:5.50,desc:"Fragrant coconut rice served with sambal, egg, peanuts and anchovies.",img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",cal:520,protein:18,carbs:72,fat:18,available:true},
{id:2,name:"Chicken Rice",category:"Rice",price:7.00,desc:"Steamed rice served with tender chicken and house chilli sauce.",img:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",cal:610,protein:32,carbs:78,fat:17,available:true},
{id:3,name:"Fried Rice",category:"Rice",price:6.50,desc:"Wok-fried rice with vegetables, egg and savoury seasoning.",img:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",cal:580,protein:16,carbs:85,fat:16,available:true},
{id:4,name:"Tom Yam Fried Rice",category:"Rice",price:7.50,desc:"Spicy fried rice with fragrant tom yam flavour.",img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",cal:620,protein:20,carbs:82,fat:19,available:true},
{id:5,name:"Mee Goreng",category:"Noodles",price:6.00,desc:"Stir-fried noodles with vegetables, egg and special sauce.",img:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800",cal:560,protein:17,carbs:79,fat:18,available:true},
{id:6,name:"Chicken Kuey Teow",category:"Noodles",price:7.00,desc:"Flat rice noodles wok-fried with chicken and vegetables.",img:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800",cal:590,protein:25,carbs:76,fat:17,available:true},
{id:7,name:"Tom Yam Noodles",category:"Noodles",price:7.50,desc:"Hot and sour tom yam soup with noodles and vegetables.",img:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800",cal:480,protein:22,carbs:64,fat:13,available:true},
{id:8,name:"Chicken Chop",category:"Chicken",price:12.00,desc:"Grilled chicken chop served with fries and black pepper sauce.",img:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800",cal:720,protein:42,carbs:55,fat:32,available:true},
{id:9,name:"Crispy Fried Chicken",category:"Chicken",price:8.00,desc:"Golden crispy chicken served with a side of sauce.",img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800",cal:680,protein:38,carbs:40,fat:38,available:true},
{id:10,name:"Chicken Burger",category:"Burgers",price:8.50,desc:"Juicy chicken patty with lettuce, tomato and house dressing.",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",cal:550,protein:29,carbs:48,fat:24,available:true},
{id:11,name:"Beef Burger",category:"Burgers",price:9.50,desc:"Beef patty with cheese, fresh vegetables and burger sauce.",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",cal:640,protein:34,carbs:46,fat:34,available:true},
{id:12,name:"French Fries",category:"Snacks",price:4.00,desc:"Crispy golden fries with a light seasoning.",img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800",cal:320,protein:4,carbs:42,fat:15,available:true},
{id:13,name:"Chicken Nuggets",category:"Snacks",price:5.00,desc:"Crunchy chicken nuggets served with dipping sauce.",img:"https://images.unsplash.com/photo-1562967914-608f82629710?w=800",cal:390,protein:20,carbs:25,fat:23,available:true},
{id:14,name:"Iced Lemon Tea",category:"Drinks",price:3.00,desc:"Refreshing chilled tea with lemon.",img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800",cal:90,protein:0,carbs:22,fat:0,available:true},
{id:15,name:"Iced Chocolate",category:"Drinks",price:4.50,desc:"Cold creamy chocolate drink served over ice.",img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",cal:220,protein:7,carbs:32,fat:8,available:true},
{id:16,name:"Iced Milo",category:"Drinks",price:3.50,desc:"Classic malt chocolate drink served chilled.",img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",cal:190,protein:6,carbs:30,fat:6,available:true},
{id:17,name:"Iced Coffee",category:"Drinks",price:4.00,desc:"Smooth iced coffee with milk.",img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800",cal:130,protein:5,carbs:18,fat:4,available:true},
{id:18,name:"Matcha Latte",category:"Drinks",price:6.00,desc:"Earthy Japanese matcha blended with fresh milk.",img:"https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800",cal:180,protein:8,carbs:20,fat:7,available:true},
{id:19,name:"Strawberry Milkshake",category:"Drinks",price:6.50,desc:"Creamy strawberry milkshake.",img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",cal:290,protein:7,carbs:45,fat:9,available:true},
{id:20,name:"Chocolate Cake",category:"Desserts",price:6.00,desc:"Moist chocolate cake with rich cocoa flavour.",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",cal:410,protein:6,carbs:54,fat:20,available:true},
{id:21,name:"Cheesecake",category:"Desserts",price:7.00,desc:"Creamy baked cheesecake with a buttery base.",img:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",cal:430,protein:8,carbs:38,fat:28,available:true},
{id:22,name:"Waffle",category:"Desserts",price:5.50,desc:"Warm waffle served with chocolate drizzle.",img:"https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800",cal:360,protein:7,carbs:48,fat:15,available:true},
{id:23,name:"Pancakes",category:"Desserts",price:6.00,desc:"Fluffy pancakes with syrup.",img:"https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800",cal:390,protein:9,carbs:58,fat:13,available:true},
{id:24,name:"Fruit Salad",category:"Desserts",price:4.50,desc:"Fresh seasonal fruit pieces.",img:"https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800",cal:160,protein:2,carbs:38,fat:1,available:true}
];

let cart=[],orders=[],selectedFood=null,detailQty=1,activeCategory="All",trackingIndex=0,activeOrderId=null;

const money=n=>"RM"+Number(n).toFixed(2);

function toast(msg){
 let t=document.getElementById("toast");
 t.textContent=msg;
 t.style.display="block";
 setTimeout(()=>t.style.display="none",2400);
}

function showPage(id){ if(document.getElementById("roleSelect").value!=="customer" && id!=="dashboard")id="dashboard";
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 document.getElementById(id).classList.add("active");
 document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.page===id));
 if(id==="cart")renderCart();
 if(id==="orders")renderOrders();
 if(id==="dashboard")renderDashboard();
 if(id==="checkout")renderCheckoutSummary();
 window.scrollTo({top:0,behavior:"smooth"});
}

document.querySelectorAll(".nav button").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));

function renderCategories(){
 let cats=["All",...new Set(foods.map(f=>f.category))];
 document.getElementById("categoryChips").innerHTML=cats.map(c=>`<button class="chip ${c===activeCategory?"active":""}" onclick="setCategory('${c}')">${c}</button>`).join("");
}

function setCategory(c){
 activeCategory=c;
 renderCategories();
 renderMenu();
}

function renderMenu(){
 let q=document.getElementById("searchInput").value.toLowerCase();
 let list=foods.filter(f=>(activeCategory==="All"||f.category===activeCategory)&&(f.name.toLowerCase().includes(q)||f.desc.toLowerCase().includes(q)));
 document.getElementById("menuGrid").innerHTML=list.map(f=>`
 <article class="food-card">
 <img src="${f.img}" alt="${f.name}" onerror="this.removeAttribute('src');this.style.visibility='hidden'">
 <div class="food-body">
 <div class="food-title"><h3>${f.name}</h3><span class="price">${money(f.price)}</span></div>
 <p>${f.desc}</p>
 <div class="meta"><span>${f.category}</span><span class="${f.available?"available":"unavailable"}">${f.available?"Available":"Unavailable"}</span></div>
 <button class="primary full" ${!f.available?"disabled":""} onclick="openDetail(${f.id})">View Details</button>
 </div></article>`).join("")||'<div class="empty">No menu items found.</div>';
}

document.getElementById("searchInput").addEventListener("input",renderMenu);

function openDetail(id){
 selectedFood=foods.find(f=>f.id===id);
 detailQty=1;
 document.getElementById("detailImage").src=selectedFood.img;
 document.getElementById("detailName").textContent=selectedFood.name;
 document.getElementById("detailCategory").textContent=selectedFood.category;
 document.getElementById("detailPrice").textContent=money(selectedFood.price);
 document.getElementById("detailDescription").textContent=selectedFood.desc;
 document.getElementById("detailAvailability").textContent=selectedFood.available?"Available":"Unavailable";
 document.getElementById("detailQty").textContent=detailQty;
 document.getElementById("detailCafe").value=cart[0]?.cafe||"";
 document.getElementById("customNote").value="";
 updateNutrition();
 showPage("detail");
}

function changeDetailQty(n){
 detailQty=Math.max(1,detailQty+n);
 document.getElementById("detailQty").textContent=detailQty;
 updateNutrition();
}

function updateNutrition(){
 if(!selectedFood)return;
 document.getElementById("nCal").textContent=Math.round(selectedFood.cal*detailQty);
 document.getElementById("nProtein").textContent=(selectedFood.protein*detailQty).toFixed(1)+"g";
 document.getElementById("nCarbs").textContent=(selectedFood.carbs*detailQty).toFixed(1)+"g";
 document.getElementById("nFat").textContent=(selectedFood.fat*detailQty).toFixed(1)+"g";
}

document.getElementById("addToCartBtn").addEventListener("click",()=>{
 let cafe=document.getElementById("detailCafe").value;
 if(!cafe)return toast("Please choose a cafeteria.");
 if(cart.length&&cart[0].cafe!==cafe)return toast("Please use the same cafeteria for all items in one order.");
 let note=document.getElementById("customNote").value;
 let existing=cart.find(x=>x.id===selectedFood.id&&x.note===note);
 if(existing)existing.qty+=detailQty;
 else cart.push({...selectedFood,qty:detailQty,cafe,note});
 updateCartCount();
 toast("Added to cart successfully.");
 showPage("cart");
});

function updateCartCount(){
 document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
}

function renderCart(){
 let el=document.getElementById("cartContent");
 if(!cart.length){
  el.innerHTML='<div class="panel empty"><div style="font-size:42px">🛒</div><h3>Your cart is empty</h3><p>Choose something delicious from the menu.</p><button class="primary" onclick="showPage(\'home\')">Browse Menu</button></div>';
  return;
 }
 let sub=cart.reduce((s,x)=>s+x.price*x.qty,0);
 el.innerHTML=`<div class="two-col">
 <div class="panel"><h3>Selected items</h3>
 <p class="muted">Cafeteria: <b>${cart[0].cafe}</b></p>
 ${cart.map((x,index)=>`<div class="cart-row">
 <img src="${x.img}" alt="">
 <div><h4>${x.name}</h4><small class="muted">${money(x.price)} each ${x.note?" · "+x.note:""}</small>
 <div class="qty" style="margin-top:8px"><button onclick="changeCartQty(${index},-1)">−</button><b>${x.qty}</b><button onclick="changeCartQty(${index},1)">+</button></div></div>
 <div><div class="price">${money(x.price*x.qty)}</div><button class="danger" style="margin-top:8px;padding:6px 9px" onclick="removeCart(${index})">Remove</button></div>
 </div>`).join("")}
 </div>
 <div class="panel"><h3>Order summary</h3>
 <div class="summary-line"><span>Subtotal</span><b>${money(sub)}</b></div>
 <div class="summary-line"><span>Delivery fee</span><span>Calculated at checkout</span></div>
 <div class="summary-line total"><span>Subtotal</span><span>${money(sub)}</span></div>
 <button class="primary full" onclick="showPage('checkout')">Proceed to Checkout</button>
 </div></div>`;
}

function changeCartQty(id,n){
 let x=cart[id];
 x.qty+=n;
 if(x.qty<=0)removeCart(id);
 else{updateCartCount();renderCart();}
}

function removeCart(id){
 cart.splice(id,1);
 updateCartCount();
 renderCart();
}

function toggleFulfilment(){
 requestAnimationFrame(drawDropMap);
 let v=document.querySelector('input[name="fulfilment"]:checked').value;
 document.getElementById("pickupFields").classList.toggle("hidden",v!=="Pickup");
 document.getElementById("deliveryFields").classList.toggle("hidden",v!=="Delivery");
 renderCheckoutSummary();
}

function renderCheckoutSummary(){
 if(!cart.length){showPage("cart");return;}
 let sub=cart.reduce((s,x)=>s+x.price*x.qty,0);
 let type=document.querySelector('input[name="fulfilment"]:checked')?.value||"Pickup";
 let fee=type==="Delivery"?2:0;
 document.getElementById("checkoutSummary").innerHTML=`
 <p class="muted">From ${cart[0].cafe}</p>
 ${cart.map(x=>`<div class="summary-line"><span>${x.name} × ${x.qty}</span><b>${money(x.price*x.qty)}</b></div>`).join("")}
 <div class="summary-line"><span>Subtotal</span><b>${money(sub)}</b></div>
 <div class="summary-line"><span>${type==="Delivery"?"Runner delivery fee":"Pickup fee"}</span><b>${money(fee)}</b></div>
 <div class="summary-line total"><span>Total</span><span>${money(sub+fee)}</span></div>`;
}

function nextOrderNumber() {
 const highest = orders.reduce((max, order) => {
  const match = /^EE-(\d+)$/.exec(order.orderNumber || order.id);
  return match ? Math.max(max, Number(match[1])) : max;
 }, 0);
 return `EE-${String(highest + 1).padStart(4, '0')}`;
}

function displayOrderNumber(order) {
 return order.orderNumber || order.id;
}

function placeOrder(){
 if(!cart.length)return toast("Your cart is empty.");
 let type=document.querySelector('input[name="fulfilment"]:checked').value;
 let pickup=document.getElementById("pickupTime").value;
 let location=document.getElementById("deliveryLocation").value;
 let details=document.getElementById("deliveryDetails").value.trim();

 if(type==="Pickup"&&!pickup)return toast("Please select a pickup time slot.");
 if(type==="Delivery"&&!applyCoordinates())return toast("Choose a delivery pin first.");

 let payment=document.querySelector('input[name="payment"]:checked').value;
 let subtotal=cart.reduce((s,x)=>s+x.price*x.qty,0),fee=type==="Delivery"?2:0;

 let order={
  id:nextOrderNumber(),
  items:cart.map(x=>({...x})),
  cafe:cart[0].cafe,
  type,pickup,location:type==="Delivery"?location:"",details:type==="Delivery"?details:"",deliveryPin:type==="Delivery"?{...dropPin}:null,payment,
  total:subtotal+fee,
  status:"Received",
  date:new Date().toLocaleString(),
  runnerAccepted:false
 };

 for(const item of cart){ const f=foods.find(f=>f.id===item.id); if(!f.available || cart.filter(i=>i.id===item.id).reduce((n,i)=>n+i.qty,0)>f.stock)return toast("Insufficient stock for "+f.name); }
 for(const item of cart)foods.find(f=>f.id===item.id).stock-=item.qty;
 orders.unshift(order);
 cart=[];
 updateCartCount();
 activeOrderId=order.id;
 toast("Order created successfully! Demo payment processed.");
 showPage("orders");
}

function renderOrders(){
 let el=document.getElementById("ordersContent");
 if(!orders.length){
  el.innerHTML='<div class="panel empty"><div style="font-size:42px">🧾</div><h3>No orders yet</h3><p>Your orders will appear here.</p><button class="primary" onclick="showPage(\'home\')">Start Ordering</button></div>';
  return;
 }
 el.innerHTML=orders.map(o=>`<div class="panel">
 <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
 <div><b>${displayOrderNumber(o)}</b><div class="muted" style="font-size:12px">${o.date}</div></div>
 <b class="price">${money(o.total)}</b></div>
 <p class="muted">${o.items.map(x=>x.name+" × "+x.qty).join(", ")}</p>
 <div class="meta"><span>${o.cafe} · ${o.type}</span><b>${o.status}</b></div>
 <button class="secondary" onclick="reorder('${o.id}')">Reorder</button> <button class="primary" onclick="openTracking('${o.id}')">View Order Progress</button> <button class="secondary" onclick="openReceipt('${o.id}')">View receipt</button>
 </div>`).join("");
}

function openTracking(id){
 activeOrderId=id;
 trackingIndex=0;
 let o=orders.find(x=>x.id===id);
 document.getElementById("trackingOrderId").textContent=displayOrderNumber(o)+" · "+o.cafe;
 renderTracking();
 showPage("tracking");
}

function orderStatuses(o){return o.type==="Pickup"?["Received","Preparing","Ready for Pickup","Collected"]:["Received","Preparing","Ready for Pickup","Runner Assigned","On the Way","Delivered"];}
const statuses=["Received","Preparing","Ready for Pickup","Runner Assigned","On the Way","Delivered"];

function renderTracking(){
 let o=orders.find(x=>x.id===activeOrderId);
 let statuses=orderStatuses(o);
 let current=statuses.indexOf(o.status);
 document.getElementById("trackingSteps").innerHTML=statuses.map((s,i)=>`<span class="step ${i<=current?"done":""}">${i+1}. ${s}</span>`).join("");
 let runner=o.type==="Delivery";
 document.getElementById("runnerTracking").innerHTML=runner?`
 <p><b>Delivery to:</b> ${pinLink(o)} – ${safeText(o.details || "")}</p>
 <p><b>Runner:</b> ${o.runnerAccepted?"Runner A (Demo) · Accepted":"Waiting for an available campus runner"}</p>`
 :`<div class="notice">Pickup time: ${o.pickup}. Please collect your order at ${o.cafe} when the status is Ready for Pickup.</div>`;
}

function advanceTracking(){ return;
 let o=orders.find(x=>x.id===activeOrderId);
 let statuses=orderStatuses(o);
 let i=statuses.indexOf(o.status);
 if(i<statuses.length-1){
  o.status=statuses[i+1];
  if(o.status==="Runner Assigned")o.runnerAccepted=true;
  renderTracking();
  toast("Order status updated.");
 }
}

document.getElementById("roleSelect").addEventListener("change",()=>showPage("dashboard"));

function renderDashboard(){
 let role=document.getElementById("roleSelect").value;
 document.querySelectorAll(".role-panel").forEach(x=>x.classList.add("hidden"));
 document.getElementById(role+"Dash").classList.remove("hidden");

 let titles={
  customer:"Customer Dashboard",
  vendor:"Cafeteria Vendor Dashboard",
  runner:"Campus Runner Dashboard",
  admin:"Administrator Dashboard"
 };

 document.getElementById("dashboardTitle").textContent=titles[role];
 document.getElementById("customerOrders").textContent=orders.length;
 document.getElementById("customerSpent").textContent=money(orders.reduce((s,o)=>s+o.total,0));
 document.getElementById("customerCart").textContent=cart.reduce((s,x)=>s+x.qty,0);
 document.getElementById("vendorOrders").textContent=orders.length;

 document.getElementById("vendorOrderList").innerHTML=orders.length?
 orders.map(o=>`<div class="summary-line">
 <span>${o.id} · ${o.items.map(i=>i.name).join(", ")}</span>
 <select onchange="vendorUpdate('${o.id}',this.value)">
 <option ${o.status==="Received"?"selected":""}>Received</option>
 <option ${o.status==="Preparing"?"selected":""}>Preparing</option>
 <option ${o.status==="Ready for Pickup"?"selected":""}>Ready for Pickup</option>
 <option ${o.status==="Delivered"?"selected":""}>Delivered</option>
 </select></div>`).join("")
 :"<p class='muted'>No incoming orders yet.</p>";

 document.getElementById("vendorMenuList").innerHTML=foods.map(f=>`
 <div class="summary-line">
 <span>${f.name} · ${money(f.price)}</span>
 <label><input type="checkbox" ${f.available?"checked":""} onchange="toggleAvailability(${f.id},this.checked)"> Available</label>
 </div>`).join("");

 let deliveryOrders=orders.filter(o=>o.type==="Delivery"&&["Ready for Pickup","Runner Assigned","On the Way"].includes(o.status));

 document.getElementById("runnerTaskList").innerHTML=deliveryOrders.length?
 deliveryOrders.map(o=>`<div class="panel">
 <b>${o.id}</b><p class="muted">${o.cafe} → ${pinLink(o)}, ${safeText(o.details || "")}</p>
 <p>Status: ${o.status}</p>
 <button class="primary" onclick="runnerAccept('${o.id}')">${o.runnerAccepted?"Task accepted":"Accept delivery"}</button>
 </div>`).join("")
 :"<p class='muted'>No available delivery requests at the moment.</p>";

 document.getElementById("adminOrders").textContent=orders.length;
 document.getElementById("adminOrderList").innerHTML=orders.length?
 orders.map(o=>`<div class="summary-line"><span>${o.id} · ${o.type} · ${o.payment}</span><b>${o.status}</b></div>`).join("")
 :"<p class='muted'>No system activity yet.</p>";
}

function vendorUpdate(id,status){ if(document.getElementById("roleSelect").value!=="vendor")return;
 const order=orders.find(o=>o.id===id); if(!order || orderStatuses(order).indexOf(status)!==orderStatuses(order).indexOf(order.status)+1)return toast("Follow the next order preparation step.");
 let o=orders.find(x=>x.id===id);
 if(o){o.status=status;toast("Order status updated.");renderDashboard();}
}

function toggleAvailability(id,v){ if(document.getElementById("roleSelect").value!=="vendor")return;
 foods.find(x=>x.id===id).available=v;
 renderMenu();
 toast("Menu availability updated.");
}

function runnerAccept(id){ if(document.getElementById("roleSelect").value!=="runner")return;
 let o=orders.find(x=>x.id===id);
 if(o){
  o.runnerAccepted=true;
  if(statuses.indexOf(o.status)<3)o.status="Runner Assigned";
  toast("Delivery task accepted.");
  renderDashboard();
 }
}

renderCategories();
renderMenu();
updateCartCount();
renderDashboard();
