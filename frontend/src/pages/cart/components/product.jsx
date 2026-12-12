import { DisplayQuantity } from "../../../components/displayQuantity";
import { useState } from "react";
import { RemoveCartItem } from "../../../components/removeCartItem.jsx";
import { ProductPrice } from "../../../components/ProductPrice.jsx";

export function Product({ id, img_name, name, price, discount_percentage = 0, quantity }) {
  const [displayRemove, setDisplayRemove] = useState(false);

  const removeProduct = (id) => {
    setDisplayRemove(true);
  };
  const IMG_URL = import.meta.env.VITE_IMAGES_STORAGE + "/products/" + id + ".webp";

  return (
    <>
      {displayRemove && (
        <RemoveCartItem
          productId={id}
          display={setDisplayRemove}
        />
      )}
      <article className="bg-[#FFFFFF] rounded-md flex flex-row items-start shadow-[0px_4px_8px_0px_rgba(0,_0,_0,_0.1)] h-36">
        <section
          key={id}
          className="flex flex-row items-center gap-5 flex-1  p-3"
        >
          <img
            src={IMG_URL}
            alt=""
            className="w-24 mb-5 rounded-md aspect-square"
          />

          <div>
            <h2 className="w-full text-balance font-semibold opacity-75 line-clamp-2 mb-1">
              {name}
            </h2>
            <div className="mt-auto w-full">
              <ProductPrice
                price={price}
                discount_percentage={discount_percentage}
              />
              <DisplayQuantity
                quantity={quantity}
                id={id}
              />
            </div>
          </div>
        </section>
        <span
          className="flex justify-end pr-2 text-2xl cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
          onClick={() => removeProduct(id)}
        >
          ×
        </span>
      </article>
    </>
  );
}
