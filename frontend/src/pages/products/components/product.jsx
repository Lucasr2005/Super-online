import { useDispatch, useSelector } from "react-redux";
import { DisplayQuantity } from "../../../components/displayQuantity.jsx";
import { ProductPrice } from "../../../components/ProductPrice.jsx";
import toast from "react-hot-toast";
const addProduct = (id, dispatch) => {
  if (id) {
    dispatch({ type: "@cart/addProduct", payload: { id } });
    toast.success("Producto agregado al carrito");
  }
};

export function Product({ id, name, price, discount_percentage = 0 }) {
  const cartProduct = useSelector((state) => {
    return state.cart.find((product) => product.id === id);
  });
  const IMG_URL = import.meta.env.VITE_IMAGES_STORAGE + "/products/" + id + ".webp";

  const dispatch = useDispatch();
  return (
    <>
      <div
        key={id}
        className=" bg-[#FFFFFF] p-3 rounded-md flex flex-col items-center  shadow-[0px_4px_8px_0px_rgba(0,_0,_0,_0.1)] min-h-[340px] max-h-[340px] max-w-[220px]
         "
      >
        <img
          src={IMG_URL}
          alt=""
          className="w-40 mb-3 rounded-md aspect-square "
        />
        <h2 className="w-full text-balance font-semibold opacity-75 line-clamp-2 leading-snug mb-1">
          {name}
        </h2>
        <ProductPrice
          price={price}
          discount_percentage={discount_percentage}
        />
        {cartProduct ? (
          <div className="mt-auto w-full flex justify-center items-center flex-1">
            <DisplayQuantity
              quantity={cartProduct.quantity}
              id={id}
            />
          </div>
        ) : (
          <div className="mt-auto w-full">
            <button
              className="bg-[#007BFF] text-white p-2 my-1.5 w-full text-sm rounded-sm cursor-pointer"
              onClick={() => addProduct(id, dispatch)}
            >
              Agregar al carrito
            </button>
          </div>
        )}
      </div>
    </>
  );
}
