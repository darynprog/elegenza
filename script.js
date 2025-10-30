const PRODUCTS = [
  {id:1,title:'Платье "Romance"',brand:'Zara',category:'Clothing',price:25900,img:'https://images.pexels.com/photos/6311659/pexels-photo-6311659.jpeg?auto=compress&cs=tinysrgb&w=900'},
  {id:2,title:'Жібек блузка',brand:'Mango',category:'Clothing',price:17900,img:'https://images.pexels.com/photos/7679726/pexels-photo-7679726.jpeg?auto=compress&cs=tinysrgb&w=900'},
  {id:3,title:'Классикалық туфли',brand:'Aldo',category:'Shoes',price:22900,img:'https://images.pexels.com/photos/291762/pexels-photo-291762.jpeg?auto=compress&cs=tinysrgb&w=900'},
  {id:4,title:'Сөмке "City Chic"',brand:'Michael Kors',category:'Bags',price:31900,img:'https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=900'},
  {id:5,title:'Алқа "Golden Shine"',brand:'Pandora',category:'Jewelry',price:9900,img:'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900'},
  {id:6,title:'Күзгі пальто',brand:'H&M',category:'Clothing',price:39900,img:'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=900'}
];

const productsEl = document.getElementById('products');
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartList = document.getElementById('cartList');
const totalEl = document.getElementById('total');
const checkoutBtn = document.getElementById('checkoutBtn');
let CART = {};

function renderProducts(list){
  productsEl.innerHTML = '';
  list.forEach(p=>{
    const div=document.createElement('div');
    div.className='product';
    div.innerHTML=`
      <div class="thumb"><img src="${p.img}" alt="${p.title}"></div>
      <div class="meta">
        <div class="title">${p.title}</div>
        <div class="brand-label">${p.brand}</div>
        <div class="price">${p.price.toLocaleString('ru-RU')} ₸</div>
        <button class="add" data-id="${p.id}">Себетке қосу</button>
      </div>`;
    productsEl.appendChild(div);
  });
}
renderProducts(PRODUCTS);

document.querySelectorAll('.chip').forEach(ch=>{
  ch.onclick=()=>{
    const f=ch.dataset.filter;
    if(f==='all')renderProducts(PRODUCTS);
    else renderProducts(PRODUCTS.filter(p=>p.category===f));
  };
});

document.body.addEventListener('click',e=>{
  if(e.target.matches('.add')){
    const id=+e.target.dataset.id;
    const p=PRODUCTS.find(x=>x.id===id);
    if(!CART[id])CART[id]={...p,qty:0};
    CART[id].qty++;
    updateCartUI();
  }
  if(e.target.id==='cartBtn'){
    cartDrawer.style.display=cartDrawer.style.display==='block'?'none':'block';
  }
});

function updateCartUI(){
  const items=Object.values(CART);
  cartList.innerHTML='';
  let total=0; let count=0;
  items.forEach(it=>{
    total+=it.price*it.qty; count+=it.qty;
    const el=document.createElement('div');
    el.className='cart-item';
    el.innerHTML=`
      <img src="${it.img}" alt="">
      <div style="flex:1">
        <div>${it.title}</div>
        <small>${it.qty} × ${it.price.toLocaleString('ru-RU')} ₸</small>
      </div>`;
    cartList.appendChild(el);
  });
  totalEl.textContent=total.toLocaleString('ru-RU')+' ₸';
  cartBtn.textContent=`Себет (${count})`;
  if(!items.length)cartList.innerHTML='<p style="color:#777">Себет бос</p>';
}

checkoutBtn.onclick=()=>{
  if(Object.keys(CART).length===0)return alert('Себет бос!');
  const name=prompt('Атыңыз:');
  if(!name)return;
  alert(`Рахмет, ${name}! Тапсырысыңыз қабылданды 💖`);
  CART={};updateCartUI();cartDrawer.style.display='none';
};
