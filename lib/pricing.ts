/** A missing or invalid price is not a free product. Zero is an explicit valid price. */
export function isValidPrice(price: unknown): price is number {
  return typeof price === 'number' && Number.isFinite(price) && price >= 0;
}

export function formatPrice(price: unknown): string {
  return isValidPrice(price)
    ? new Intl.NumberFormat('es-GT', { style: 'currency', currency: 'GTQ' }).format(price)
    : 'Consultar precio';
}

export function isValidQuantity(quantity: unknown): quantity is number {
  return typeof quantity === 'number' && Number.isSafeInteger(quantity) && quantity > 0;
}
