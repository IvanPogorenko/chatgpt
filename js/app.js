// ---------- Основные данные ----------
const products = [
  {id:1, name:"Товар 1", price:1999, desc:"Краткое описание товара 1", category:"Электроника",
   img:"images/1.jpg"},
  {id:2, name:"Товар 2", price:2999, desc:"Краткое описание товара 2", category:"Аксессуары",
   img:"images/2.jpg"},
  {id:3, name:"Товар 3", price:3999, desc:"Краткое описание товара 3", category:"Электроника",
   img:"images/3.jpg"},
  {id:4, name:"Товар 4", price:4999, desc:"Краткое описание товара 4", category:"Домашняя техника",
   img:"images/4.jpg"},
  {id:5, name:"Товар 5", price:5999, desc:"Краткое описание товара 5", category:"Аксессуары",
   img:"images/5.jpg"},
  {id:6, name:"Товар 6", price:6999, desc:"Краткое описание товара 6", category:"Электроника",
   img:"images/6.jpg"},
  {id:7, name:"Товар 7", price:7999, desc:"Краткое описание товара 7", category:"Домашняя техника",
   img:"images/7.jpg"},
  {id:8, name:"Товар 8", price:8999, desc:"Краткое описание товара 8", category:"Аксессуары",
   img:"images/8.jpg"}
];

// ---------- Утилиты ----------
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const createEl = (tag, attrs={}) => {
  const el=document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));
  return el;
};

// ---------- Рендер каталога ----------
function renderCatalog(filter='', sort='') {
  const grid = $('#product-grid');
  grid.innerHTML = '';
  let filtered = products.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));
  if (sort === 'price-asc') filtered.sort((a,b)=>a.price-b.price);
  if (sort === 'price-desc') filtered.sort((a,b)=>b.price-a.price);

  filtered.forEach(prod => {
    const card = createEl('div', {'class':'card'});
    card.innerHTML = `
      <img src="${prod.img}" alt="Изображение ${prod.name}">
      <h3>${prod.name}</h3>
      <p class="price">$${prod.price.toFixed(2)}</p>
      <p class="desc">${prod.desc}</p>
      <button data-id="${prod.id}" class="add-to-cart">В корзину</button>
      <button data-id="${prod.id}" class="add-to-fav">Избранное</button>
    `;
    grid.appendChild(card);
  });
}

// ---------- Корзина ----------
let cart = JSON.parse(localStorage.getItem('cart')) || {};

function updateCartUI() {
  const itemsContainer = $('#cart-items');
  itemsContainer.innerHTML = '';
  let total = 0;
  Object.entries(cart).forEach(([id, qty]) => {
    const prod = products.find(p=>p.id==id);
    total += prod.price * qty;
    const itemEl = createEl('div', {'class':'cart-item'});
    itemEl.innerHTML = `
      <span>${prod.name}</span>
      <span>$${(prod.price*qty).toFixed(2)}</span>
      <button data-id="${id}" class="inc">+</button>
      <button data-id="${id}" class="dec">-</button>
      <button data-id="${id}" class="remove">Удалить</button>
    `;
    itemsContainer.appendChild(itemEl);
  });
  $('#total-price').textContent = `Итого: $${total.toFixed(2)}`;
}

// ---------- Избранное ----------
let favorites = JSON.parse(localStorage.getItem('favorites')) || {};

function updateFavoritesUI() {
  const favGrid = $('#favorite-grid');
  favGrid.innerHTML = '';
  Object.entries(favorites).forEach(([id, qty]) => {
    const prod = products.find(p=>p.id==id);
    const card = createEl('div', {'class':'card'});
    card.innerHTML = `
      <img src="${prod.img}" alt="Изображение ${prod.name}">
      <h3>${prod.name}</h3>
      <p class="price">$${prod.price.toFixed(2)}</p>
      <button data-id="${id}" class="remove-fav">Удалить</button>
    `;
    favGrid.appendChild(card);
  });
}

// ---------- Инициализация ----------
document.addEventListener('DOMContentLoaded', () => {
  renderCatalog();

  // Search
  $('#search').addEventListener('input', e=>{
    renderCatalog(e.target.value, $('#sort').value);
  });

  // Sort
  $('#sort').addEventListener('change', e=>{
    renderCatalog($('#search').value, e.target.value);
  });

  // Add to cart
  $$('#product-grid').forEach(grid => {
    grid.addEventListener('click', e=>{
      if (e.target.matches('.add-to-cart')) {
        const id = e.target.dataset.id;
        cart[id] = (cart[id]||0)+1;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        alert('Товар добавлен в корзину');
      }
    });
  });

  // Add to favorites
  $$('#product-grid').forEach(grid => {
    grid.addEventListener('click', e=>{
      if (e.target.matches('.add-to-fav')) {
        const id = e.target.dataset.id;
        favorites[id] = (favorites[id]||0)+1;
        localStorage.setItem('favorites', JSON.stringify(favorites));
        updateFavoritesUI();
        alert('Товар добавлен в избранное');
      }
    });
  });

  // Cart modal toggle
  $('#cart').addEventListener('click', e=>{
    if (e.target.id === 'checkout-btn') {
      $('#order-form').classList.remove('hidden');
      $('#cart').classList.add('hidden');
    }
  });

  // Checkout form submit
  $('#checkoutForm').addEventListener('submit', e=>{
    e.preventDefault();
    const {name, phone, address} = Object.fromEntries(new FormData(e.target));
    if (!name || !phone || !address) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }
    alert(`Заказ оформлен!`);
    cart = {}; localStorage.removeItem('cart'); updateCartUI();
  });

  // Auth modal toggle
  $('#auth-link').addEventListener('click', () => {
    $('#auth-modal').classList.toggle('hidden');
  });

  // Switch tabs in auth modal
  $$('#auth-modal .tabs button').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const tab = btn.dataset.tab;
      $$('#auth-modal .tab-content').forEach(tc=>tc.classList.remove('active'));
      $('#'+(tab==='login'?'loginForm':'registerForm')).classList.add('active');
      $$('#auth-modal .tabs button').forEach(b=>b.classList.toggle('active', b===btn));
    });
  });

  // Login & Register submit handlers (простой валидатор)
});