const productsContainer = document.querySelector('[data-products-container]');
const searchInput = document.querySelector('#catalog-search');
const categoryFilter = document.querySelector('#category-filter');
const sortSelect = document.querySelector('#sort-select');
const catalogCount = document.querySelector('.catalog-count');
const catalogEmpty = document.querySelector('.catalog-empty');
const resetCatalog = document.querySelector('#reset-catalog');
const catalogState = { query: '', category: 'all', sort: 'default' };

function createProductCard(product) {
  const card = document.createElement('article');
  card.classList.add('product-card');
  const image = document.createElement('img');
  image.className = 'product-card__image';
  image.src = product.image;
  image.alt = '';
  image.loading = 'lazy';
  const title = document.createElement('h2');
  title.className = 'product-card__title';
  const productLink = document.createElement('a');
  productLink.href = `product.html?id=${product.id}`;
  productLink.textContent = product.title;
  title.append(productLink);
  const description = document.createElement('p');
  description.className = 'product-card__description';
  description.textContent = product.description;
  const price = document.createElement('p');
  price.className = 'product-card__price';
  price.textContent = formatPrice(calculateFinalPrice(product.price, product.discountPercent));
  const status = document.createElement('p');
  status.className = 'product-card__status';
  status.textContent = `${getProductStatus(product)} · Рейтинг ${product.rating}`;
  if (product.isAvailable) status.classList.add('product-card__status--available');
  const button = document.createElement('button');
  button.className = 'button button--primary product-card__button';
  button.type = 'button';
  button.dataset.productId = product.id;
  button.textContent = product.isAvailable ? 'В корзину' : 'Недоступно';
  button.disabled = !product.isAvailable;
  card.append(image, title, description, price, status, button);
  return card;
}

function updateCatalog() {
  let preparedProducts = searchProducts(products, catalogState.query);
  preparedProducts = filterProductsByCategory(preparedProducts, catalogState.category);
  if (catalogState.sort === 'price-asc') {
    preparedProducts = sortProductsByPrice(preparedProducts);
  } else if (catalogState.sort === 'price-desc') {
    preparedProducts = sortProductsByPrice(preparedProducts, 'desc');
  } else if (catalogState.sort === 'title-asc') {
    preparedProducts = [...preparedProducts].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }
  productsContainer.replaceChildren();
  preparedProducts.forEach((product) => productsContainer.append(createProductCard(product)));
  catalogCount.textContent = `Найдено товаров: ${preparedProducts.length}`;
  catalogEmpty.hidden = preparedProducts.length > 0;
}

searchInput.addEventListener('input', () => {
  catalogState.query = searchInput.value;
  updateCatalog();
});
categoryFilter.addEventListener('change', () => {
  catalogState.category = categoryFilter.value;
  updateCatalog();
});
sortSelect.addEventListener('change', () => {
  catalogState.sort = sortSelect.value;
  updateCatalog();
});
productsContainer.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-product-id]');
  if (!button) return;
  addToCart(Number(button.dataset.productId));
});
resetCatalog.addEventListener('click', () => {
  searchInput.value = catalogState.query = '';
  categoryFilter.value = catalogState.category = 'all';
  sortSelect.value = catalogState.sort = 'default';
  updateCatalog();
  searchInput.focus();
});
updateCatalog();
