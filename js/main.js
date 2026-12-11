function formatPrice(price) {
  return `${price} руб.`;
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

const message = document.querySelector(".js-message");
const output = document.querySelector(".product-output");
if (message && output) {
  console.log("Файл main.js подключён");
  console.table(product);
  console.log(formatPrice(product.price), calculateDiscount(product.price, product.discountPercent));
  console.log(createProductSummary(product));
  message.textContent = "JavaScript подключён корректно.";
  output.textContent = createProductSummary(product);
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
