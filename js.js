// ============================================
// INICIALIZAR AOS
// ============================================
AOS.init({ duration: 800, once: true });

// ============================================
// SCROLL HEADER
// ============================================
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) navbar.style.background = 'rgba(10, 10, 10, 0.98)';
  else navbar.style.background = 'rgba(10, 10, 10, 0.95)';
});

// ============================================
// PRODUCTOS (16 productos)
// ============================================
const products = [
  { id: 1, name: "Laptop Gamer Pro", category: "tecnologia", price: 1299.99, oldPrice: 1599.99, image: "ing 1.jpg", description: "RTX 4060, 16GB RAM, 1TB SSD", badge: "Oferta" },
 
  { id: 2, name: "Smartphone X10", category: "tecnologia", price: 599.99, oldPrice: 699.99, image: "ing2.jpg", description: "5G, 108MP, 5000mAh", badge: "" },
  { id: 3, name: "Auriculares Bluetooth", category: "tecnologia", price: 79.99, oldPrice: 0, image: "ing3.jpg", description: "Cancelación de ruido", badge: "" },
  { id: 4, name: "Tablet Ultra", category: "tecnologia", price: 349.99, oldPrice: 429.99, image: "ing4.jpg", description: "10.5 pulgadas, 128GB", badge: "Envío gratis" },
  { id: 5, name: "Camiseta Deportiva", category: "moda", price: 29.99, oldPrice: 49.99, image: "ing5.jpg", description: "Algodón 100%", badge: "Oferta" },
  { id: 6, name: "Zapatillas Running", category: "moda", price: 89.99, oldPrice: 0, image: "ing6.jpg", description: "Suela amortiguada", badge: "" },
  { id: 7, name: "Chaqueta Jeans", category: "moda", price: 59.99, oldPrice: 89.99, image: "ing7.jpg", description: "Denim premium", badge: "Oferta" },
  { id: 8, name: "Gorra Urbana", category: "moda", price: 19.99, oldPrice: 0, image: "ing8.jpg", description: "Ajustable", badge: "" },
  { id: 9, name: "Teclado Mecánico RGB", category: "gamers", price: 129.99, oldPrice: 0, image: "ing9.jpg", description: "Switches rojos", badge: "" },
  { id: 10, name: "Mouse Gamer", category: "gamers", price: 49.99, oldPrice: 79.99, image: "ing10.jpg", description: "16000 DPI, RGB", badge: "Oferta" },
  { id: 11, name: "Monitor Curvo", category: "gamers", price: 299.99, oldPrice: 399.99, image: "ing11.jpg", description: "27 pulgadas, 144Hz", badge: "Envío gratis" },
 { id: 12, name: "Silla Gamer", category: "gamers", price: 249.99, oldPrice: 0, image: "ing12.jpg", description: "Ergonómica", badge: "" },
  { id: 13, name: "Lámpara LED", category: "hogar", price: 39.99, oldPrice: 0, image: "ing13.jpg", description: "Escritorio regulable", badge: "" },
  { id: 14, name: "Set de Cocina", category: "hogar", price: 49.99, oldPrice: 79.99, image: "ing14.jpg", description: "Utensilios antiadherentes", badge: "Oferta" },
  { id: 15, name: "Almohada Memory", category: "hogar", price: 35.99, oldPrice: 0, image: "ing15.webp", description: "Ergonómica", badge: "" },
  { id: 16, name: "Difusor Aromas", category: "hogar", price: 24.99, oldPrice: 39.99, image: "ing16.webp", description: "Ultrasónico", badge: "" }
];


let currentCategory = 'all';
let currentSearch = '';

function renderProducts() {
  const grid = document.getElementById('productosGrid');
  let filtered = products;
  
  if (currentCategory !== 'all') filtered = filtered.filter(p => p.category === currentCategory);
  if (currentSearch) filtered = filtered.filter(p => p.name.toLowerCase().includes(currentSearch.toLowerCase()));
  
  grid.innerHTML = filtered.map(p => `
    <div class="col-md-6 col-lg-3" data-aos="fade-up">
      <div class="product-card">
        <div class="product-img">
          ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
          <img src="${p.image}" alt="${p.name}" onclick="showProductModal(${p.id})">
        </div>
        <div class="product-info">
          <div class="product-category">${p.category}</div>
          <h3 class="product-title">${p.name}</h3>
          <div class="product-price">
            $${p.price.toFixed(2)}
            ${p.oldPrice ? `<span class="product-old-price">$${p.oldPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="btn-add-cart" onclick="addToCart(${p.id})"><i class="bi bi-cart-plus"></i> Agregar</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterProducts(category) {
  currentCategory = category;
  document.querySelectorAll('.tab-btn-custom').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  renderProducts();
}

function filterByCategory(category) {
  currentCategory = category;
  document.querySelectorAll('.tab-btn-custom').forEach(btn => {
    if (btn.innerText.toLowerCase() === category) btn.classList.add('active');
    else btn.classList.remove('active');
  });
  renderProducts();
  document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
}

function searchProducts() {
  currentSearch = document.getElementById('searchInput').value;
  renderProducts();
}

function showProductModal(id) {
  const p = products.find(p => p.id === id);
  document.getElementById('modalTitle').innerHTML = p.name;
  document.getElementById('modalImg').src = p.image;
  document.getElementById('modalDesc').innerHTML = p.description;
  document.getElementById('modalPrice').innerHTML = `$${p.price.toFixed(2)}`;
  window.currentProductId = id;
  new bootstrap.Modal(document.getElementById('productModal')).show();
}

// ============================================
// CARRITO
// ============================================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); updateCartCount(); renderCart(); }
function updateCartCount() { document.getElementById('cartCount').innerText = cart.reduce((s, i) => s + i.quantity, 0); }
function addToCart(id) {
  const p = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  existing ? existing.quantity++ : cart.push({ ...p, quantity: 1 });
  saveCart();
  showAlert('✨ Producto agregado al carrito', 'success');
}
function removeFromCart(id) { cart = cart.filter(i => i.id !== id); saveCart(); }
function updateQuantity(id, change) {
  const item = cart.find(i => i.id === id);
  if (item) { item.quantity += change; if (item.quantity <= 0) removeFromCart(id); else saveCart(); }
}
function renderCart() {
  const container = document.getElementById('cartItems');
  const total = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
  document.getElementById('cartTotal').innerText = `$${total.toFixed(2)}`;
  if (!cart.length) { container.innerHTML = '<p class="text-center text-white-50">Tu carrito está vacío</p>'; return; }
  container.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${i.image}" alt=""></div>
      <div class="cart-item-info">
        <div class="cart-item-title">${i.name}</div>
        <div class="cart-item-price">$${i.price.toFixed(2)}</div>
        <div class="cart-item-quantity">
          <button onclick="updateQuantity(${i.id}, -1)">-</button><span>${i.quantity}</span><button onclick="updateQuantity(${i.id}, 1)">+</button>
          <button onclick="removeFromCart(${i.id})" style="color:#ff00ff;border:none;background:none"><i class="bi bi-trash"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}
function toggleCart() { document.getElementById('cartSidebar').classList.toggle('open'); document.getElementById('overlay').classList.toggle('open'); }
function checkout() {
  if (!cart.length) { showAlert('❌ Carrito vacío', 'error'); return; }
  showAlert('🛍️ Compra realizada! Te contactaremos', 'success');
  cart = []; saveCart(); toggleCart();
}

// ============================================
// TESTIMONIOS
// ============================================
const testimonios = [
  { name: "María González", img: "ing20.jpg", stars: 5, text: "Excelente tienda, los productos son de calidad y el envío fue rápido." },
  { name: "Carlos López", img: "ing21.jpg", stars: 5, text: "La mejor experiencia de compra online. Recomendado 100%." },
  { name: "Ana Martínez", img: "ing22.jpg", stars: 4, text: "Buenos precios y atención al cliente excepcional." }
];
function renderTestimonios() {
  document.getElementById('testimoniosGrid').innerHTML = testimonios.map(t => `
    <div class="col-md-4" data-aos="fade-up">
      <div class="testimonio-card text-center">
        <img class="testimonio-img" src="${t.img}"><div class="testimonio-stars">${'⭐'.repeat(t.stars)}</div>
        <p>"${t.text}"</p><h5 class="mb-0 text-white">${t.name}</h5>
      </div>
    </div>
  `).join('');
}

// ============================================
// BLOG
// ============================================
const blogPosts = [
  { title: "Los mejores regalos para gamers", date: "15 Mar 2026", img: "ing17.jpg" },
  { title: "Tendencias en moda 2026", date: "10 Mar 2026", img: "ing18.jpg" },
  { title: "Cómo cuidar tus dispositivos", date: "5 Mar 2026", img: "ing19.jpg" }
];
function renderBlog() {
  document.getElementById('blogGrid').innerHTML = blogPosts.map(p => `
    <div class="col-md-4" data-aos="fade-up">
      <div class="blog-card"><div class="blog-img"><img src="${p.img}"></div>
      <div class="blog-content"><div class="blog-date"><i class="bi bi-calendar"></i> ${p.date}</div>
      <h3 class="blog-title">${p.title}</h3><a href="#" class="text-neon-cyan" style="color: var(--neon-cyan);">Leer más →</a></div></div>
    </div>
  `).join('');
}

// ============================================
// CUENTA REGRESIVA
// ============================================
function startCountdown() {
  const target = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);
  setInterval(() => {
    const now = new Date().getTime(), diff = target - now;
    if (diff > 0) {
      document.getElementById('days').innerText = Math.floor(diff / (1000*60*60*24));
      document.getElementById('hours').innerText = Math.floor((diff % (86400000)) / (3600000));
      document.getElementById('minutes').innerText = Math.floor((diff % (3600000)) / (60000));
      document.getElementById('seconds').innerText = Math.floor((diff % (60000)) / 1000);
    }
  }, 1000);
}

// ============================================
// ALERTAS
// ============================================
function showAlert(msg, type) {
  const alert = document.createElement('div');
  alert.className = `alert alert-${type === 'success' ? 'success' : 'danger'} position-fixed top-0 end-0 m-3`;
  alert.style.zIndex = '9999';
  alert.style.backgroundColor = type === 'success' ? '#00ff88' : '#ff00ff';
  alert.style.color = '#0a0a0a';
  alert.style.fontWeight = 'bold';
  alert.style.padding = '15px 25px';
  alert.style.borderRadius = '10px';
  alert.style.boxShadow = `0 0 20px ${type === 'success' ? '#00ff88' : '#ff00ff'}`;
  alert.innerHTML = msg;
  document.body.appendChild(alert);
  setTimeout(() => alert.remove(), 4000);
}

// ============================================
// NEWSLETTER
// ============================================
document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showAlert(`📧 Suscrito: ${email}`, 'success');
    e.target.reset();
  } else showAlert('❌ Email inválido', 'error');
});

// ============================================
// VALIDACIONES CONTACTO
// ============================================
const validateField = (field, validator, errorId) => {
  const val = field.value.trim();
  const error = document.getElementById(errorId);
  if (!validator(val) && val) { error.style.display = 'block'; field.style.borderColor = '#ff00ff'; return false; }
  else if (val) { error.style.display = 'none'; field.style.borderColor = '#00ff88'; return true; }
  else { error.style.display = 'none'; field.style.borderColor = '#00f3ff'; return false; }
};

const validators = { nombre: v => v.split(' ').length >= 2, email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), telefono: v => /^\d{10}$/.test(v), mensaje: v => v.length >= 10 };

['contactNombre', 'contactEmail', 'contactTelefono', 'contactMensaje'].forEach(id => {
  const field = document.getElementById(id);
  if (field) {
    field.addEventListener('blur', () => validateField(field, validators[id.replace('contact', '').toLowerCase()], `error${id.replace('contact', '')}`));
    if (id === 'contactTelefono') {
      field.addEventListener('input', function() { this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10); });
    }
  }
});

document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const n = validateField(document.getElementById('contactNombre'), validators.nombre, 'errorNombre');
  const e2 = validateField(document.getElementById('contactEmail'), validators.email, 'errorEmail');
  const t = validateField(document.getElementById('contactTelefono'), validators.telefono, 'errorTelefono');
  const m = validateField(document.getElementById('contactMensaje'), validators.mensaje, 'errorMensaje');
  if (!n || !e2 || !t || !m) return showAlert('❌ Completa todos los campos', 'error');
  showAlert('✨ Mensaje enviado! Te contactaremos', 'success');
  e.target.reset();
  ['contactNombre', 'contactEmail', 'contactTelefono', 'contactMensaje'].forEach(id => document.getElementById(id).style.borderColor = '#00f3ff');
});

// ============================================
// INICIALIZAR
// ============================================
renderProducts();
renderTestimonios();
renderBlog();
updateCartCount();
startCountdown();

console.log('🚀 MundoStore - Diseño NEÓN cargado correctamente');
console.log('💚 Colores neón: Cyan, Verde, Rosa, Púrpura');