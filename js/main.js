function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`;
}

function calculateDiscount(price, discountPercent) {
  if (discountPercent < 0 || discountPercent > 100) return 0;
  return price * discountPercent / 100;
}

function calculateFinalPrice(price, discountPercent) {
  return Math.round((price - calculateDiscount(price, discountPercent)) * 100) / 100;
}

function getProductStatus(product) {
  return product.isAvailable ? "В наличии" : "Нет в наличии";
}

function createProductSummary(product) {
  const price = calculateFinalPrice(product.price, product.discountPercent);
  return `${product.title}: ${formatPrice(price)} Статус: ${getProductStatus(product)}.`;
}

function getProductTitles(products) {
  return products.map((product) => product.title);
}

function getAvailableProducts(products) {
  return products.filter((product) => product.isAvailable);
}

function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase().replaceAll('ё', 'е');

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter((product) => {
    return product.title.toLowerCase().replaceAll('ё', 'е').includes(normalizedQuery);
  });
}

function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }

  return products.filter((product) => {
    return product.category === category;
  });
}

function sortProductsByPrice(products, direction = 'asc') {
  const productsCopy = [...products];

  if (direction === 'desc') {
    return productsCopy.sort((a, b) => b.price - a.price);
  }

  return productsCopy.sort((a, b) => a.price - b.price);
}

function findProductById(products, id) {
  return products.find((product) => product.id === id);
}

function calculateTotalPrice(products) {
  return products.reduce((sum, product) => {
    return sum + product.price;
  }, 0);
}

function countAvailableProducts(products) {
  return products.filter((product) => product.isAvailable).length;
}

function calculateAveragePrice(products) {
  if (products.length === 0) {
    return 0;
  }

  const totalPrice = calculateTotalPrice(products);
  return Math.round(totalPrice / products.length);
}

function getPreparedProducts(products, query, category, sortDirection) {
  let result = [...products];

  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = sortProductsByPrice(result, sortDirection);

  return result;
}

if (document.querySelector(".product-output")) {
  console.table(products);
  console.log(getProductTitles(products));
  console.table(getAvailableProducts(products));
  console.table(searchProducts(products, 'ко'));
  console.table(filterProductsByCategory(products, 'kitchen'));
  console.table(sortProductsByPrice(products, 'asc'));
  console.table(sortProductsByPrice(products, 'desc'));
  const foundProduct = findProductById(products, 3);
  if (foundProduct) {
    console.log(foundProduct.title);
  } else {
    console.log('Товар не найден');
  }
  console.log(calculateTotalPrice(products));
  console.log(countAvailableProducts(products));
  console.log(calculateAveragePrice(products));
  console.table(getPreparedProducts(products, 'ко', 'kitchen', 'asc'));

  const messageElement = document.querySelector('.js-message');
  const productOutputElement = document.querySelector('.product-output');

  if (messageElement) {
    messageElement.textContent = 'Массив товаров и функции обработки данных подключены.';
  }

  if (productOutputElement) {
    productOutputElement.textContent = [
      `Всего товаров: ${products.length}`,
      `Товаров в наличии: ${countAvailableProducts(products)}`,
      `Средняя цена: ${calculateAveragePrice(products)} руб.`,
      `Результатов поиска "ко": ${searchProducts(products, 'ко').length}`
    ].join('\n');
  }
}

if (document.getElementById("order-form")) {
  // Находим окно, кнопки и скрытое поле товара.
  const orderDialog = document.getElementById("order-dialog");
  const orderButtons = document.querySelectorAll(".product-card__button");
  const closeDialogButton = document.getElementById("close-order-dialog");
  const selectedProductInput = document.getElementById("selected-product");

  // При нажатии записываем товар и открываем форму.
  orderButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productName = button.dataset.product;
      selectedProductInput.value = productName;
      orderDialog.showModal();
    });
  });

  if (closeDialogButton) {
    closeDialogButton.addEventListener("click", () => {
      orderDialog.close();
    });
  }

  const orderForm = document.getElementById("order-form");
  const successMessage = document.getElementById("success-message");

  const formErrors = document.getElementById("form-errors");
  const formErrorsList = document.getElementById("form-errors-list");

  // Показываем понятный список ошибок со ссылками на поля.
  function updateFormErrors() {
    formErrorsList.replaceChildren();
    Array.from(orderForm.elements).forEach((field) => {
      if (!field.willValidate) return;
      field.removeAttribute("aria-invalid");
      if (!field.validity.valid) {
        field.setAttribute("aria-invalid", "true");
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = "#" + field.id;
        link.textContent = field.labels[0].textContent.trim() + ": " + field.validationMessage;
        link.addEventListener("click", (event) => {
          event.preventDefault();
          field.focus();
        });
        item.append(link);
        formErrorsList.append(item);
      }
    });
    formErrors.hidden = formErrorsList.children.length === 0;
    return formErrors.hidden;
  }

  // После первой проверки убираем исправленные ошибки при вводе.
  orderForm.addEventListener("input", () => {
    if (!formErrors.hidden) updateFormErrors();
  });

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.hidden = true;
    if (!updateFormErrors()) {
      orderForm.reportValidity();
      return;
    }

    successMessage.hidden = false;
    orderForm.reset();
    if (orderDialog) {
      orderDialog.close();
    }
  });
}
