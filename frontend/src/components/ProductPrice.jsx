import { formatPrice, getDiscountDetails } from "../functions/price.js";

export function ProductPrice({ price, discount_percentage = 0, className = "" }) {
  const { numericPrice, discount, hasDiscount, discountedPrice } = getDiscountDetails(
    price,
    discount_percentage,
  );

  return (
    <div className={`w-full min-h-[42px] flex flex-col justify-center ${className}`}>
      {hasDiscount && (
        <span className="text-xs text-gray-400 line-through leading-tight">
          ${formatPrice(numericPrice)}
        </span>
      )}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <p className="text-sm md:text-base font-semibold text-gray-900 leading-tight">
          ${formatPrice(discountedPrice)}
        </p>
        {hasDiscount && (
          <span className="text-[11px] md:text-xs font-semibold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded leading-none whitespace-nowrap">
            {discount}% OFF
          </span>
        )}
      </div>
    </div>
  );
}
