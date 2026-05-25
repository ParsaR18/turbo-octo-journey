export const calculateTotal = (items, priceKey = 'unitPrice', qtyKey = 'quantity') =>
  items.reduce((sum, item) => sum + (item[priceKey] || 0) * (item[qtyKey] || 0), 0);