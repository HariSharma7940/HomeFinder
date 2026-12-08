// 18500000 -> "NPR 1,85,00,000" (Nepali/Indian digit grouping)
export function formatPrice(price: number) {
  return `NPR ${price.toLocaleString("en-IN")}`;
}