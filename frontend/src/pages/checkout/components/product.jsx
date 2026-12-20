import { formatPrice, getDiscountDetails } from "../../../functions/price.js";

export function Product({ name, price, quantity, discount_percentage = 0 }) {
  const { discountedPrice } = getDiscountDetails(price, discount_percentage);

  return (
    <article className="flex flex-row justify-between items-center gap-3 text-sm">
      <span className="font-semibold w-6 text-center shrink-0">{quantity}</span>
      <h2 className="flex-1 min-w-0 text-balance opacity-75 line-clamp-1 md:text-base">
        {name}
      </h2>
      <p className="font-semibold shrink-0 text-right whitespace-nowrap">
        ${formatPrice(discountedPrice)}
      </p>
    </article>
  );
}
