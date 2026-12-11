const products = [
  {id:1, name:"سماعات لاسلكية برو", cat:"electronics", catLabel:"إلكترونيات", price:45000, old:65000, desc:"عزل ضوضاء وبطارية تدوم 30 ساعة.", img:"https://picsum.photos/seed/headphones/600/400"},
  {id:2, name:"ساعة ذكية X2", cat:"electronics", catLabel:"إلكترونيات", price:89000, old:110000, desc:"تتبع صحي وشاشة لمس ساطعة.", img:"https://picsum.photos/seed/smartwatch/600/400"},
  {id:3, name:"حذاء رياضي إير", cat:"fashion", catLabel:"أزياء", price:75000, old:null, desc:"خفيف ومريح للجري اليومي.", img:"https://picsum.photos/seed/shoes/600/400"},
  {id:4, name:"حقيبة جلد كلاسيكية", cat:"fashion", catLabel:"أزياء", price:58000, old:72000, desc:"جلد طبيعي وتصميم أنيق.", img:"https://picsum.photos/seed/bag/600/400"},
  {id:5, name:"نظارة شمسية أفياتور", cat:"accessories", catLabel:"إكسسوارات", price:32000, old:null, desc:"حماية UV400 وإطار معدني.", img:"https://picsum.photos/seed/sunglasses/600/400"},
  {id:6, name:"كاميرا فورية", cat:"electronics", catLabel:"إلكترونيات", price:125000, old:150000, desc:"اطبع صورك فوراً وشارك اللحظة.", img:"https://picsum.photos/seed/camera/600/400"},
  {id:7, name:"لوحة مفاتيح ميكانيكية", cat:"electronics", catLabel:"إلكترونيات", price:67000, old:null, desc:"إضاءة RGB وأزرار ميكانيكية.", img:"https://picsum.photos/seed/keyboard/600/400"},
  {id:8, name:"قميص قطن بريميوم", cat:"fashion", catLabel:"أزياء", price:28000, old:35000, desc:"قطن 100% ومقاسات متعددة.", img:"https://picsum.photos/seed/shirt/600/400"},
];
let cart = JSON.parse(localStorage.getItem('ali-store-cart') || '[]');
let activeCat = 'all';
let query = '';

const grid = document.getElementById('productGrid');
const fmt = n => n.toLocaleString('ar-IQ') + ' د.ع';

function render(){
  const list = products.filter(p => (activeCat==='all' || p.cat===activeCat) && p.name.includes(query));
  document.getElementById('emptyState').hidden = list.length !== 0;
  grid.innerHTML = list.map(p => `
    <article class="card">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="card-body">
        <span class="cat">${p.catLabel}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div><span class="price">${fmt(p.price)}</span>${p.old ? `<span class="old-price">${fmt(p.old)}</span>` : ''}</div>
        <button class="add-btn" onclick="addToCart(${p.id})">أضف إلى السلة</button>
      </div>
    </article>`).join('');
  renderCart();
}
function saveCart(){ localStorage.setItem('ali-store-cart', JSON.stringify(cart)); }
function addToCart(id){
  const item = cart.find(i => i.id === id);
  if(item) item.qty++; else cart.push({id, qty:1});
  saveCart(); renderCart(); showToast('تمت الإضافة إلى السلة ✓');
}
function changeQty(id, d){
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += d;
  if(item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart(); renderCart();
}
function renderCart(){
  const count = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartCount').textContent = count;
  const box = document.getElementById('cartItems');
  if(!cart.length){ box.innerHTML = '<p style="color:#888;text-align:center;padding:20px">سلتك فارغة. أضف بعض المنتجات!</p>'; }
  else {
    box.innerHTML = cart.map(i => {
      const p = products.find(x=>x.id===i.id);
      return `<div class="cart-item">
        <img src="${p.img}" alt="${p.name}">
        <div style="flex:1"><strong>${p.name}</strong><div>${fmt(p.price)}</div>
        <div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${i.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div>
        <strong>${fmt(p.price*i.qty)}</strong></div>`;
    }).join('');
  }
  const total = cart.reduce((s,i)=> s + products.find(p=>p.id===i.id).price * i.qty, 0);
  document.getElementById('cartTotal').textContent = fmt(total);
}
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg; t.hidden = false;
  setTimeout(()=> t.hidden = true, 2200);
}
function openCart(o){
  document.getElementById('cartDrawer').classList.toggle('open', o);
  document.getElementById('cartDrawer').setAttribute('aria-hidden', !o);
  document.getElementById('overlay').hidden = !o;
}
document.getElementById('cartBtn').onclick = () => openCart(true);
document.getElementById('closeCart').onclick = () => openCart(false);
document.getElementById('overlay').onclick = () => openCart(false);
document.getElementById('clearCart').onclick = () => { cart=[]; saveCart(); renderCart(); };
document.getElementById('checkoutBtn').onclick = () => {
  if(!cart.length) return showToast('سلتك فارغة');
  showToast('شكراً! هذا طلب تجريبي — لن يتم خصم أي مبلغ.');
  cart=[]; saveCart(); renderCart(); openCart(false);
};
document.getElementById('searchInput').addEventListener('input', e => { query = e.target.value.trim(); render(); });
document.getElementById('filters').addEventListener('click', e => {
  if(e.target.tagName !== 'BUTTON') return;
  document.querySelectorAll('#filters button').forEach(b=>b.classList.remove('active'));
  e.target.classList.add('active');
  activeCat = e.target.dataset.cat; render();
});
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('newsletterMsg').hidden = false;
  e.target.reset();
});
render();
