export function formatPrice(value) {
  const rounded = Math.round(value * 100) / 100;
  return rounded.toFixed(2);
}

export function getDiscountDetails(price, discountPercentage = 0) {
  const numericPrice = Number(price) || 0;
  const discount = Number(discountPercentage) || 0;
  const hasDiscount = discount > 0 && discount <= 100;
  const discountedPrice = hasDiscount
    ? numericPrice * (1 - discount / 100)
    : numericPrice;

  return {
    numericPrice,
    discount,
    hasDiscount,
    discountedPrice,
  };
}
