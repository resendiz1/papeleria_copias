const NUMERO_WHATSAPP = '522381271940';

const catalogo = [
  { id: 1,  img: 'https://images.pexels.com/photos/5905443/pexels-photo-5905443.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Cuaderno Profesional',   desc: 'Raya 100 hojas',            precio: 45 },
  { id: 2,  img: 'https://images.pexels.com/photos/5905443/pexels-photo-5905443.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Cuaderno Profesional',   desc: 'Raya 200 hojas',            precio: 65 },
  { id: 3,  img: 'https://images.pexels.com/photos/6193084/pexels-photo-6193084.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Bolígrafo tinta negra',  desc: 'Punta fina',                precio: 12 },
  { id: 4,  img: 'https://images.pexels.com/photos/6193084/pexels-photo-6193084.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Bolígrafo tinta azul',   desc: 'Punta fina',                precio: 12 },
  { id: 5,  img: 'https://images.pexels.com/photos/5582597/pexels-photo-5582597.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Lápiz #2',               desc: 'Hexagonal',                 precio: 8 },
  { id: 6,  img: 'https://images.pexels.com/photos/7718804/pexels-photo-7718804.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Goma de borrar',         desc: 'Blanca',                     precio: 7 },
  { id: 7,  img: 'https://images.pexels.com/photos/7718804/pexels-photo-7718804.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Sacapuntas',             desc: 'Metálico',                   precio: 6 },
  { id: 8,  img: 'https://images.pexels.com/photos/5582597/pexels-photo-5582597.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Regla 30 cm',           desc: 'Plástico transparente',      precio: 15 },
  { id: 9,  img: 'https://images.pexels.com/photos/6193084/pexels-photo-6193084.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Marcatextos',            desc: 'Amarillo fluorescente',      precio: 18 },
  { id: 10, img: 'https://images.pexels.com/photos/7054789/pexels-photo-7054789.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Colores',                desc: 'Caja 12 piezas',             precio: 35 },
  { id: 11, img: 'https://images.pexels.com/photos/7718804/pexels-photo-7718804.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Pegamento en barra',     desc: '40 g',                       precio: 10 },
  { id: 12, img: 'https://images.pexels.com/photos/7718804/pexels-photo-7718804.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Tijeras',                desc: 'Punta roma',                 precio: 20 },
  { id: 13, img: 'https://images.pexels.com/photos/5905443/pexels-photo-5905443.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Papel bond',             desc: 'Paquete 100 hojas carta',    precio: 25 },
  { id: 14, img: 'https://images.pexels.com/photos/8099379/pexels-photo-8099379.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Folder carta',           desc: 'Colores surtidos',           precio: 5 },
  { id: 15, img: 'https://images.pexels.com/photos/8099379/pexels-photo-8099379.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Folder oficio',          desc: 'Colores surtidos',           precio: 6 },
  { id: 16, img: 'https://images.pexels.com/photos/7718804/pexels-photo-7718804.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Engrapadora',            desc: 'Chica metálica',             precio: 45 },
  { id: 17, img: 'https://images.pexels.com/photos/8099375/pexels-photo-8099375.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Clips',                  desc: 'Caja 100 piezas',            precio: 10 },
  { id: 18, img: 'https://images.pexels.com/photos/6193084/pexels-photo-6193084.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Notas adhesivas',        desc: 'Paquete 50 hojas',           precio: 15 },
  { id: 19, img: 'https://images.pexels.com/photos/7580861/pexels-photo-7580861.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Calculadora científica', desc: 'Básica',                     precio: 85 },
  { id: 20, img: 'https://images.pexels.com/photos/5905443/pexels-photo-5905443.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', nombre: 'Cuaderno cuadrícula',    desc: '100 hojas profesional',      precio: 45 },
];

const catalogGrid = document.getElementById('catalogGrid');

function renderCatalogo() {
  catalogo.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.id = `prod-${p.id}`;
    div.setAttribute('data-animate', 'fadeInUp');
    div.dataset.delay = `${((p.id - 1) % 10) * 0.07}`;
    div.innerHTML = `
      <img class="prod-img" src="${p.img}" alt="${p.nombre}" loading="lazy">
      <h4>${p.nombre}</h4>
      <div class="desc">${p.desc}</div>
      <div class="precio">$${p.precio}</div>
      <button class="btn-add" data-id="${p.id}">Agregar</button>
      <div class="card-qty hidden">
        <button class="cq-minus" data-id="${p.id}">−</button>
        <span class="cq-count" data-id="${p.id}">0</span>
        <button class="cq-plus" data-id="${p.id}">+</button>
      </div>
    `;
    catalogGrid.appendChild(div);
  });
}

let cart = {};
const cartToggle = document.getElementById('cartToggle');
const cartOverlay = document.getElementById('cartOverlay');
const cartPanel = document.getElementById('cartPanel');
const cartItems = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartTotal = document.getElementById('cartTotal');
const orderBtn = document.getElementById('orderWhatsApp');
let cartOpen = false;

function actualizarCarrito() {
  const total = Object.values(cart).reduce((s, i) => s + i.qty * i.precio, 0);
  const count = Object.values(cart).reduce((s, i) => s + i.qty, 0);
  cartBadge.textContent = count;
  cartTotal.textContent = `$${total}`;
  orderBtn.disabled = count === 0;

  document.querySelectorAll('.btn-add').forEach(btn => {
    const id = parseInt(btn.dataset.id);
    const inCart = !!cart[id];
    btn.classList.toggle('hidden', inCart);
    const qtyDiv = btn.parentElement.querySelector('.card-qty');
    qtyDiv.classList.toggle('hidden', !inCart);
    if (inCart) {
      qtyDiv.querySelector('.cq-count').textContent = cart[id].qty;
    }
  });

  renderCarritoItems();
}

function renderCarritoItems() {
  const entries = Object.values(cart);
  if (entries.length === 0) {
    cartItems.innerHTML = `<div class="empty">Tu carrito está vacío <i class="fas fa-shopping-cart"></i></div>`;
    return;
  }
  let html = '';
  entries.forEach(i => {
    html += `
      <div class="cart-item">
        <img class="cart-item-img" src="${i.img}" alt="${i.nombre}">
        <div class="info">
          <h4>${i.nombre}</h4>
          <div class="sub">${i.desc} — $${i.precio} c/u</div>
        </div>
        <div class="qty-controls">
          <button class="qty-minus" data-id="${i.id}">−</button>
          <span class="qty">${i.qty}</span>
          <button class="qty-plus" data-id="${i.id}">+</button>
        </div>
        <div class="line-total">$${i.qty * i.precio}</div>
      </div>
    `;
  });
  cartItems.innerHTML = html;

  document.querySelectorAll('.qty-plus').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      cart[id].qty++;
      actualizarCarrito();
    });
  });
  document.querySelectorAll('.qty-minus').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      cart[id].qty--;
      if (cart[id].qty <= 0) delete cart[id];
      actualizarCarrito();
    });
  });
}

catalogGrid.addEventListener('click', e => {
  const plus = e.target.closest('.cq-plus');
  if (plus) {
    const id = parseInt(plus.dataset.id);
    const prod = catalogo.find(p => p.id === id);
    if (!prod) return;
    if (cart[id]) {
      cart[id].qty++;
    } else {
      cart[id] = { ...prod, qty: 1 };
    }
    actualizarCarrito();
    return;
  }
  const minus = e.target.closest('.cq-minus');
  if (minus) {
    const id = parseInt(minus.dataset.id);
    if (!cart[id]) return;
    cart[id].qty--;
    if (cart[id].qty <= 0) delete cart[id];
    actualizarCarrito();
    return;
  }
  const btn = e.target.closest('.btn-add');
  if (!btn) return;
  const id = parseInt(btn.dataset.id);
  const prod = catalogo.find(p => p.id === id);
  if (!prod) return;
  if (cart[id]) {
    delete cart[id];
  } else {
    cart[id] = { ...prod, qty: 1 };
  }
  actualizarCarrito();
});

function toggleCart(open) {
  cartOpen = open !== undefined ? open : !cartOpen;
  cartOverlay.classList.toggle('open', cartOpen);
  cartPanel.classList.toggle('open', cartOpen);
  document.body.style.overflow = cartOpen ? 'hidden' : '';
}

cartToggle.addEventListener('click', () => toggleCart(true));
cartOverlay.addEventListener('click', () => toggleCart(false));

orderBtn.addEventListener('click', () => {
  const entries = Object.values(cart);
  if (entries.length === 0) return;
  let msg = '¡Hola! Quiero hacer un pedido:\n\n';
  let total = 0;
  entries.forEach(i => {
    const subt = i.qty * i.precio;
    total += subt;
    msg += `• ${i.nombre} (${i.desc}) x${i.qty} = $${subt}\n`;
  });
  msg += `\n📍 Total: $${total}\n\nPor favor confirmen disponibilidad. Gracias!`;
  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  cart = {};
  actualizarCarrito();
  toggleCart(false);
});

emailjs.init('m202FJpgz8JlMhJrh');

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const alertDiv = document.getElementById('formAlert');
  const loader = document.getElementById('formLoader');
  const nombre = document.getElementById('formName').value.trim();
  const telefono = document.getElementById('formPhone').value.trim();
  const mail = document.getElementById('formEmail').value.trim();
  const mensaje = document.getElementById('formMessage').value.trim();

  if (!nombre || !telefono || !mensaje) {
    alertDiv.className = 'alert-msg error';
    alertDiv.textContent = 'Completa todos los campos obligatorios.';
    return;
  }

  alertDiv.className = 'alert-msg';
  alertDiv.textContent = '';
  loader.classList.remove('hidden');

  const params = {
    to_email: 'arturo.resendiz@grupopabsa.com',
    name: nombre,
    phone: telefono,
    email: mail,
    message: mensaje
  };

  emailjs.send('service_9m5rcfq', 'template_cfgl7gs', params)
    .then(() => {
      loader.classList.add('hidden');
      alertDiv.className = 'alert-msg success';
      alertDiv.textContent = 'Mensaje enviado correctamente.';
      this.reset();
    }, () => {
      loader.classList.add('hidden');
      alertDiv.className = 'alert-msg error';
      alertDiv.textContent = 'Error al enviar. Intenta de nuevo.';
    });
});

renderCatalogo();
actualizarCarrito();

function animarScroll() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const anim = el.dataset.animate || 'fadeInUp';
        const delay = el.dataset.delay || 0;
        el.classList.add('animate__animated', `animate__${anim}`);
        if (delay) el.style.animationDelay = `${delay}s`;
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}
animarScroll();
