const cartKey = 'kr4-js-shop-before-cart';
const cartCounter = document.querySelector('.cart-counter');
const cartList = document.querySelector('#cart-list');
const cartEmpty = document.querySelector('#cart-empty');
const cartTotal = document.querySelector('#cart-total');
const cartCheckout = document.querySelector('#cart-checkout');
const promoForm = document.querySelector('#promo-form');
const promoMessage = document.querySelector('#promo-message');
let discount = 0;

function readCart() {
  try {
    const savedIds = JSON.parse(localStorage.getItem(cartKey));
    if (Array.isArray(savedIds)) {
      return savedIds.filter((id) => findProductById(products, id)?.isAvailable);
    }
  } catch {
    return [];
  }
  return [];
}

const cartItems = readCart();

function saveCart() {
  try {
    localStorage.setItem(cartKey, JSON.stringify(cartItems));
  } catch {
    // Корзина продолжает работать на открытой странице.
  }
  renderCart();
}

function addToCart(id) {
  if (!findProductById(products, id)?.isAvailable) return;
  cartItems.push(id);
  saveCart();
}

function renderCart() {
  if (cartCounter) cartCounter.textContent = `В корзине: ${cartItems.length}`;
  if (!cartList) return;

  const cartProducts = cartItems.map((id) => findProductById(products, id));
  cartList.replaceChildren();
  cartProducts.forEach((product, index) => {
    const item = document.createElement('li');
    const text = document.createElement('span');
    const price = calculateFinalPrice(product.price, product.discountPercent);
    text.textContent = `${product.title} — ${formatPrice(price)}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button';
    button.dataset.index = index;
    button.textContent = 'Удалить';
    button.setAttribute('aria-label', `Удалить: ${product.title}`);
    item.append(text, button);
    cartList.append(item);
  });

  const total = cartProducts.reduce((sum, product) => {
    return sum + calculateFinalPrice(product.price, product.discountPercent);
  }, 0);
  cartTotal.textContent = formatPrice(calculateFinalPrice(total, discount));
  cartEmpty.hidden = cartItems.length > 0;
  cartCheckout.hidden = cartItems.length === 0;
}

if (cartList) {
  cartList.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-index]');
    if (!button) return;
    const index = Number(button.dataset.index);
    cartItems.splice(index, 1);
    saveCart();
    const buttons = cartList.querySelectorAll('button');
    const next = buttons[Math.min(index, buttons.length - 1)];
    if (next) next.focus();
    else cartEmpty.querySelector('a').focus();
  });
  promoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const code = promoForm.elements.code.value.trim().toUpperCase();
    discount = code === 'SHOP10' ? 10 : 0;
    promoMessage.textContent = discount ? 'Применена скидка 10%.' : 'Промокод не найден.';
    renderCart();
  });
}

renderCart();
