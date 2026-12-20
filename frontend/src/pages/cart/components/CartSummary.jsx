import { createOrder, getShippingPrice } from "../../../services/orders.js";
import { useState } from "react";
import { Summary } from "../../../components/Summary.jsx";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function CartSummary() {
  const [isLoading, setIsLoading] = useState(false);

  const { address, isAddressSet, shippingPrice } = useSelector((state) => state.delivery);
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleGetShippingCost = async () => {
    setIsLoading(true);
    try {
      const response = await getShippingPrice(address);
      dispatch({ type: "@delivery/setShippingPrice", payload: response.price });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const navigate = useNavigate();
  const handleCreateOrder = async () => {
    try {
      const response = await createOrder(cart, shippingPrice, address);
      navigate(`/pago?orderId=${response.orderId}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <section className="p-5">
      <h2 className="text-base font-semibold text-gray-900 mb-3">Resumen de compra</h2>
      <Summary shippingPrice={shippingPrice} />

      {isAddressSet && shippingPrice == 0 && (
        <button
          type="button"
          className="bg-gray-900 hover:bg-gray-800 py-2.5 text-white w-full rounded-xl mt-4 text-sm font-semibold disabled:opacity-50 cursor-pointer transition-colors"
          onClick={handleGetShippingCost}
          disabled={isLoading}
        >
          {isLoading ? "Calculando..." : "Calcular envío"}
        </button>
      )}
      {isAddressSet && shippingPrice > 0 && (
        <button
          type="button"
          onClick={handleCreateOrder}
          className="bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center py-2.5 w-full rounded-xl mt-4 text-sm font-semibold disabled:opacity-50 cursor-pointer transition-colors"
        >
          Confirmar orden
        </button>
      )}
    </section>
  );
}
