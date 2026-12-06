export const formatPrice = new Intl.NumberFormat('ru-RU', {
  currency: 'RUB',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
  style: 'currency'
}).format
