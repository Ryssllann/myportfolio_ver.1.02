function handleSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const data = new FormData(form);

  // Получаем значения и сразу делаем trim
  const name = data.get('name')?.trim() || '';
  const country = data.get('country')?.trim() || '';

  // Простая валидация
  if (!name) {
    showMessage('Пожалуйста, укажите ваше имя.', 'error');
    return;
  }
  if (!country) {
    showMessage('Пожалуйста, выберите страну тура.', 'error');
    return;
  }

  // Безопасное формирование сообщения (без риска XSS, даже если бы вы вставляли в HTML)
  const message = `Спасибо, ${name}! Ваша заявка на тур в ${country} принята. Мы свяжемся с вами в течение 15 минут.`;

  showMessage(message, 'success');
  form.reset();
}

// Вспомогательная функция для показа сообщения вместо alert
function showMessage(text, type) {
  const msgEl = document.getElementById('message');
  if (!msgEl) return; // если такого элемента нет — ничего не делаем

  msgEl.textContent = text;
  msgEl.className = `message ${type}`; // можно добавить стили .message.success / .message.error
  msgEl.style.display = 'block';

  // Автоматически скрыть через 5 секунд
  setTimeout(() => {
    msgEl.style.display = 'none';
    msgEl.textContent = '';
  }, 5000);
}
