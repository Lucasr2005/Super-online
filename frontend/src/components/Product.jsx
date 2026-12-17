import { useDispatch, useSelector } from "react-redux";
import { DisplayQuantity } from "./displayQuantity.jsx";
import { ProductPrice } from "./ProductPrice.jsx";
import toast from "react-hot-toast";
import { addToCart } from "../actions/cart.actions.js";

const addProduct = async (id, dispatch) => {
  if (id) {
    try {
      await addToCart(dispatch, id, 1);
      toast.success("Producto agregado al carrito");
    } catch (error) {
      toast.error("Error al agregar al carrito");
    }
  }
};

export function Product({ id, name, price, discount_percentage = 0 }) {
  const cartProduct = useSelector((state) => {
    return state.cart.find((product) => product.id === id);
  });
  const IMG_URL = import.meta.env.VITE_IMAGES_STORAGE + "/products/" + id + "/img";

  const dispatch = useDispatch();

  return (
    <article className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col min-h-[340px] max-h-[340px] w-full max-w-[220px]">
      <div className="w-full h-36 bg-gray-50/70 rounded-lg flex items-center justify-center p-2 mb-3 overflow-hidden shrink-0">
        <img
          src={IMG_URL}
          alt={name}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <h2 className="w-full text-sm font-semibold text-gray-800 line-clamp-2 leading-snug mb-1.5">
        {name}
      </h2>

      <ProductPrice
        price={price}
        discount_percentage={discount_percentage}
      />

      <div className="mt-auto pt-2 w-full">
        {cartProduct ? (
          <div className="w-full flex justify-center items-center bg-gray-50 border border-gray-200 rounded-lg py-0.5">
            <DisplayQuantity
              quantity={cartProduct.quantity}
              id={id}
            />
          </div>
        ) : (
          <button
            type="button"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 w-full text-sm font-medium rounded-lg cursor-pointer transition-colors"
            onClick={() => addProduct(id, dispatch)}
          >
            Agregar al carrito
          </button>
        )}
      </div>
    </article>
  );
}
