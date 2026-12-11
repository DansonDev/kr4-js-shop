const productParams = new URLSearchParams(location.search);
const productId = Number(productParams.get('id') ?? 1);
const currentProduct = findProductById(products, productId);
const productTitle = document.querySelector('#product-title');

if (currentProduct) {
  const categories = { kitchen: 'Кухня', home: 'Дом', electronics: 'Электроника' };
  const price = calculateFinalPrice(currentProduct.price, currentProduct.discountPercent);
  const image = document.querySelector('.product-details__image');

  productTitle.textContent = currentProduct.title;
  document.title = currentProduct.title + ' — ShopProject';
  document.querySelector('#product-description').textContent = currentProduct.description;
  image.src = currentProduct.image;
  image.alt = currentProduct.title;

  const values = {
    category: categories[currentProduct.category],
    price: formatPrice(price),
    status: getProductStatus(currentProduct)
  };
  document.querySelectorAll('[data-value]').forEach((field) => {
    field.textContent = values[field.dataset.value];
  });
  document.querySelector('#product-content').hidden = false;
} else {
  document.querySelector('#product-missing').hidden = false;
}
