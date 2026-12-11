const orderForm = document.querySelector('#order-form');

if (orderForm) {
  const fields = [orderForm.elements.name, orderForm.elements.email, orderForm.elements.phone];
  const formMessage = document.querySelector('.form-message');

  function validateField(field) {
    const value = field.value.trim();
    let message = '';
    if (field.name === 'name' && value.length < 2) message = 'Введите имя из двух или более символов.';
    if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = 'Введите email, например name@example.com.';
    if (field.name === 'phone' && !/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(value)) message = 'Введите телефон в формате +7 (900) 000-00-00.';
    document.getElementById(`${field.id}-error`).textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return message === '';
  }

  fields.forEach((field) => field.addEventListener('input', () => {
    formMessage.textContent = '';
    validateField(field);
  }));

  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formMessage.textContent = '';
    let firstInvalid = null;
    for (const field of fields) {
      if (!validateField(field) && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    if (!orderForm.reportValidity()) return;
    orderForm.reset();
    formMessage.textContent = 'Заявка проверена. Данные не отправлены.';
  });
}
