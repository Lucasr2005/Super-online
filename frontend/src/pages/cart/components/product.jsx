import { useState } from "react";
import { Trash2 } from "lucide-react";
import { DisplayQuantity } from "../../../components/displayQuantity";
import { RemoveCartItem } from "../../../components/removeCartItem.jsx";
import { ProductPrice } from "../../../components/ProductPrice.jsx";

export function Product({ id, name, price, discount_percentage = 0, quantity }) {
  const [displayRemove, setDisplayRemove] = useState(false);

  const IMG_URL = import.meta.env.VITE_IMAGES_STORAGE + "/products/" + id + ".webp";

  return (
    <>
      {displayRemove && (
        <RemoveCartItem
          productId={id}
          display={setDisplayRemove}
        />
      )}
      <article className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
        <img
          src={IMG_URL}
          alt={name}
          className="w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover bg-gray-50 shrink-0"
        />

        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-gray-900 text-sm md:text-base line-clamp-2 mb-1">
            {name}
          </h2>
          <ProductPrice
            price={price}
            discount_percentage={discount_percentage}
          />
        </div>

        <div className="flex flex-col items-end justify-between self-stretch shrink-0">
          <button
            type="button"
            aria-label="Eliminar producto"
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
            onClick={() => setDisplayRemove(true)}
          >
            <Trash2 size={18} />
          </button>

          <DisplayQuantity
            quantity={quantity}
            id={id}
          />
        </div>
      </article>
    </>
  );
}
