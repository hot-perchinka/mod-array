export function isNumericInput(value) {
  // Проверяем: только цифры, без пробелов и букв
  const numericRegex = /^\d+$/;
  return numericRegex.test(value.trim());
}

// Функция показа ошибки (можно заменить своей реализацией)
export function showError(message) {
  miss_out.textContent = "Ошибка"
}