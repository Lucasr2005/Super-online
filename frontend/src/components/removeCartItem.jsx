import { useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { removeFromCart } from "../actions/cart.actions.js";

export function RemoveCartItem({ productId, display }) {
  const dispatch = useDispatch();

  const handleRemoveItem = async () => {
    try {
      await removeFromCart(dispatch, productId);
      display(false);
    } catch (error) {
      toast.error("Error al eliminar el producto");
    }
  };
  return (
    <section
      className="fixed top-0 left-0 w-full h-full bg-black/55 flex items-center justify-center z-50"
      onClick={() => display(false)}
    >
      <div className="bg-white py-10 w-full mx-5 rounded-lg lg:max-w-md">
        <h1 className="text-sm font-semibold text-center lg:text-base">
          Deseas eliminar el producto del carrito?
        </h1>
        <div className="flex justify-center gap-5 mt-5">
          <button
            className=" text-black py-2 px-4 rounded-md cursor-pointer hover:underline"
            onClick={() => display(false)}
          >
            Cancelar
          </button>
          <button
            className="bg-red-600 text-white py-2 px-4 rounded-md cursor-pointer hover:bg-red-700"
            onClick={handleRemoveItem}
          >
            Eliminar
          </button>
        </div>
      </div>
    </section>
  );
}
