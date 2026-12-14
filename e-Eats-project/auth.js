// Local demonstration accounts. Authentication must move to a server for deployment.
const accountKey = 'eeats-accounts-v1';
const sessionKey = 'eeats-session-v1';
const cartsKey = 'eeats-carts-v1';
let signedInUser = null;
let registering = false;
const presenceKey = 'eeats-presence-v1';
const presenceTab = randomPresenceId();
const authForm = document.getElementById('authForm');
const authError = document.getElementById('authError');

function randomPresenceId(){return Math.random().toString(36).slice(2)+Date.now().toString(36);}
function updatePresence(active){
  try{
    const now=Date.now(),presence=JSON.parse(localStorage.getItem(presenceKey)||'{}');
    for(const [key,value] of Object.entries(presence))if(now-value.lastSeen>60000)delete presence[key];
    if(active&&signedInUser)presence[presenceTab]={userId:signedInUser.id,lastSeen:now};else delete presence[presenceTab];
    localStorage.setItem(presenceKey,JSON.stringify(presence));
    return new Set(Object.values(presence).map(entry=>entry.userId)).size;
  }catch(_){return 0;}
}

function readAccounts() {
  try { return JSON.parse(localStorage.getItem(accountKey) || '[]'); } catch (_) { return []; }
}
function saveAccounts(accounts) { localStorage.setItem(accountKey, JSON.stringify(accounts)); }
function normalizeEmail(email) { return email.trim().toLowerCase(); }
function randomHex(length) {
  return Array.from(crypto.getRandomValues(new Uint8Array(length)), b => b.toString(16).padStart(2, '0')).join('');
}
async function passwordHash(password, salt) {
  if (!crypto.subtle) throw new Error('Open the app through localhost to use login.');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:new TextEncoder().encode(salt), iterations:120000}, key, 256);
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, '0')).join('');
}
async function makeAccount(name, email, password, role) {
  const salt = randomHex(16);
  return {id:randomHex(16), name, email:normalizeEmail(email), role, salt, hash:await passwordHash(password, salt)};
}
async function setupDemoAccounts() {
  const accounts = readAccounts();
  const demos = [
    ['Vendor Demo','vendor@eeats.demo','vendor'],
    ['Runner Demo','runner@eeats.demo','runner'],
    ['Admin Demo','admin@eeats.demo','admin']
  ];
  for (const [name,email,role] of demos) {
    const account=accounts.find(account => account.email === email);
    if (!account) accounts.push(await makeAccount(name,email,'1234',role));
    else if (await passwordHash('Demo1234!',account.salt) === account.hash) {
      account.salt=randomHex(16);
      account.hash=await passwordHash('1234',account.salt);
    }
  }
  saveAccounts(accounts);
}
function setAuthMode(create) {
  registering=create;
  document.getElementById('authNameField').hidden=!create;
  document.getElementById('authName').required=create;
  document.getElementById('authSubmit').textContent=create?'Create customer account':'Sign in';
  document.getElementById('authPassword').autocomplete=create?'new-password':'current-password';
  document.getElementById('authPassword').minLength=create?8:4;
  document.getElementById('loginTab').classList.toggle('active',!create);
  document.getElementById('registerTab').classList.toggle('active',create);
  authError.textContent='';
}
document.getElementById('loginTab').onclick=()=>setAuthMode(false);
document.getElementById('registerTab').onclick=()=>setAuthMode(true);
document.querySelectorAll('[data-demo-email]').forEach(button=>{
  button.addEventListener('click',()=>{
    setAuthMode(false);
    document.getElementById('authEmail').value=button.dataset.demoEmail;
    document.getElementById('authPassword').value='1234';
    document.getElementById('authSubmit').focus();
  });
});
function saveCart() {
  if (!signedInUser || signedInUser.role !== 'customer') return;
  const carts=JSON.parse(localStorage.getItem(cartsKey)||'{}');
  carts[signedInUser.id]=cart;
  localStorage.setItem(cartsKey,JSON.stringify(carts));
}
function setSession(user) {
  signedInUser=user;
  if (user) {
    sessionStorage.setItem(sessionKey,user.id);
    updatePresence(true);
    roleSelect.value=user.role;
    const carts=JSON.parse(localStorage.getItem(cartsKey)||'{}');
    cart=user.role==='customer'?(carts[user.id]||[]):[];
    updateCartCount();
    document.body.classList.add('signed-in');
    document.getElementById('authScreen').hidden=true;
    document.getElementById('accountBar').hidden=false;
    document.getElementById('profileButton').textContent=user.name;
    document.querySelectorAll('.nav button').forEach(button=>button.hidden=user.role!=='customer'&&button.dataset.page!=='dashboard');
    showPage(user.role==='customer'?'home':'dashboard');
  } else {
    sessionStorage.removeItem(sessionKey);
    cart=[];updateCartCount();
    document.body.classList.remove('signed-in');
    document.getElementById('authScreen').hidden=false;
    document.getElementById('accountBar').hidden=true;
    authForm.reset();setAuthMode(false);
  }
}
authForm.addEventListener('submit',async event=>{
  event.preventDefault();authError.textContent='';
  const button=document.getElementById('authSubmit');button.disabled=true;
  try {
    const email=normalizeEmail(document.getElementById('authEmail').value);
    const password=document.getElementById('authPassword').value;
    const accounts=readAccounts();
    if(registering){
      const name=document.getElementById('authName').value.trim();
      if(!name)throw new Error('Enter your full name.');
      if(accounts.some(account=>account.email===email))throw new Error('An account already uses this email.');
      const user=await makeAccount(name,email,password,'customer');accounts.push(user);saveAccounts(accounts);setSession(user);
    }else{
      const user=accounts.find(account=>account.email===email);
      if(!user || await passwordHash(password,user.salt)!==user.hash)throw new Error('Incorrect email or password.');
      if(user.disabled)throw new Error('This account is inactive. Please contact the administrator.');
      setSession(user);
    }
    authForm.reset();
  }catch(error){authError.textContent=error.message||'Unable to sign in.';}
  finally{button.disabled=false;}
});
document.getElementById('logoutButton').onclick=()=>{saveCart();updatePresence(false);setSession(null);persistDemo();};
document.getElementById('profileButton').onclick=()=>{
  document.getElementById('profileName').value=signedInUser.name;
  document.getElementById('profileEmail').value=signedInUser.email;
  document.getElementById('profileError').textContent='';
  document.getElementById('profileDialog').showModal();
};
document.getElementById('profileClose').onclick=()=>document.getElementById('profileDialog').close();
document.getElementById('profileForm').onsubmit=event=>{
  event.preventDefault();const name=document.getElementById('profileName').value.trim();const email=normalizeEmail(document.getElementById('profileEmail').value);const accounts=readAccounts();
  if(!name){document.getElementById('profileError').textContent='Enter your name.';return;}
  if(accounts.some(account=>account.email===email&&account.id!==signedInUser.id)){document.getElementById('profileError').textContent='That email is already in use.';return;}
  const user=accounts.find(account=>account.id===signedInUser.id);if(!user)return;user.name=name;user.email=email;saveAccounts(accounts);signedInUser=user;document.getElementById('profileButton').textContent=name;document.getElementById('profileDialog').close();toast('Profile updated.');
};
// Keep each customer's cart and order history separate within this browser.
const authPlaceOrder=placeOrder;
placeOrder=function(){
  if(!signedInUser||signedInUser.role!=='customer')return;
  const previous=orders.length;authPlaceOrder();
  if(orders.length>previous){orders[0].customerId=signedInUser.id;persistDemo();renderOrders();}
  saveCart();
};
const authRenderOrders=renderOrders;
renderOrders=function(){const all=orders;try{orders=all.filter(order=>order.customerId===signedInUser?.id);authRenderOrders();}finally{orders=all;}};
const authReorder=reorder;
reorder=function(id){if(!signedInUser||!orders.some(order=>order.id===id&&order.customerId===signedInUser.id))return;authReorder(id);saveCart();};
const authDashboard=renderDashboard;
renderDashboard=function(){
  authDashboard();
  if(signedInUser?.role==='customer'){
    const own=orders.filter(order=>order.customerId===signedInUser.id);
    document.getElementById('customerOrders').textContent=own.length;
    document.getElementById('customerSpent').textContent=money(own.reduce((total,order)=>total+order.total,0));
  }
  if(signedInUser?.role==='admin'){
    const accounts=readAccounts();
    const firstStat=document.querySelector('#adminDash .stats .stat');
    if(firstStat)firstStat.innerHTML=`<strong>${updatePresence(true)}</strong><small>Active accounts in this browser</small>`;
    document.getElementById('adminDash').insertAdjacentHTML('beforeend',`<div class="panel"><div class="section-head"><h3>User accounts</h3><button type="button" class="primary" onclick="openAccountForm()">Add account</button></div><div class="table-wrap"><table><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th></th></tr>${accounts.map(account=>`<tr><td>${esc(account.name)}</td><td>${esc(account.email)}</td><td>${esc(account.role)}</td><td>${account.disabled?'Inactive':'Active'}</td><td>${account.id===signedInUser.id?'Current account':`<button class="secondary" onclick="toggleAccount('${esc(account.id)}')">${account.disabled?'Activate':'Deactivate'}</button>`}</td></tr>`).join('')}</table></div></div>`);
  }
};
function openAccountForm(){
  if(signedInUser?.role!=='admin')return;
  document.getElementById('accountForm').reset();document.getElementById('accountError').textContent='';document.getElementById('accountDialog').showModal();
}
document.getElementById('accountForm').onsubmit=async event=>{
  event.preventDefault();if(signedInUser?.role!=='admin')return;
  const form=event.currentTarget,button=form.querySelector('[type=submit]'),error=document.getElementById('accountError');
  const name=document.getElementById('accountName').value.trim(),email=normalizeEmail(document.getElementById('accountEmail').value),role=document.getElementById('accountRole').value,password=document.getElementById('accountPassword').value;
  if(!name){error.textContent='Enter a name.';return;}
  if(!['customer','vendor','runner','admin'].includes(role)){error.textContent='Choose a valid role.';return;}
  if(readAccounts().some(user=>user.email===email)){error.textContent='This email is already in use.';return;}
  button.disabled=true;
  try{const user=await makeAccount(name,email,password,role);const accounts=readAccounts();if(accounts.some(a=>a.email===email))throw new Error('This email is already in use.');accounts.push(user);saveAccounts(accounts);form.reset();document.getElementById('accountDialog').close();renderDashboard();toast('Account created.');}catch(e){error.textContent=e.message||'Unable to create the account.';}finally{button.disabled=false;}
};
function toggleAccount(id){
  if(signedInUser?.role!=='admin'||id===signedInUser.id)return;
  const accounts=readAccounts(),account=accounts.find(user=>user.id===id);if(!account)return;
  account.disabled=!account.disabled;saveAccounts(accounts);renderDashboard();
}
function openReceipt(id){
  if(signedInUser?.role!=='customer')return;
  const order=orders.find(item=>item.id===id&&item.customerId===signedInUser.id);if(!order)return;
  const subtotal=order.items.reduce((sum,item)=>sum+item.price*item.qty,0),fee=Math.max(0,order.total-subtotal);
  document.getElementById('receiptContent').innerHTML=`<div class="receipt-meta"><strong>${esc(displayOrderNumber(order))}</strong><span>${esc(order.date)}</span><span>${esc(order.cafe)} · ${esc(order.type)}</span></div><div class="table-wrap"><table><tr><th>Item</th><th>Qty</th><th>Amount</th></tr>${order.items.map(item=>`<tr><td>${esc(item.name)}${item.note?`<br><small>${esc(item.note)}</small>`:''}</td><td>${Number(item.qty)}</td><td>${money(item.price*item.qty)}</td></tr>`).join('')}</table></div><div class="summary-line"><span>Food subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-line"><span>Delivery fee</span><strong>${money(fee)}</strong></div><div class="summary-line total"><span>Total</span><strong>${money(order.total)}</strong></div><p>Payment method · ${esc(order.payment)}<br><small class="muted">Demonstration payment. No bank transaction was made.</small></p>`;
  document.getElementById('receiptDialog').showModal();
}
function printReceipt(){if(signedInUser?.role==='customer')window.print();}
document.addEventListener('click',()=>setTimeout(saveCart,0));
document.addEventListener('change',()=>setTimeout(saveCart,0));
window.addEventListener('storage',event=>{if(event.key!==accountKey||!signedInUser)return;const account=readAccounts().find(user=>user.id===signedInUser.id);if(!account||account.disabled){saveCart();setSession(null);authError.textContent='Your account is inactive. Please contact the administrator.';}});
setInterval(()=>{if(!signedInUser)return;const count=updatePresence(true);if(signedInUser.role==='admin'){const stat=document.querySelector('#adminDash .stats .stat strong');if(stat)stat.textContent=count;}},20000);
window.addEventListener('pagehide',()=>updatePresence(false));
(async()=>{try{await setupDemoAccounts();const id=sessionStorage.getItem(sessionKey);setSession(readAccounts().find(user=>user.id===id&&!user.disabled)||null);}catch(error){authError.textContent=error.message||'Unable to start login.';}})();
