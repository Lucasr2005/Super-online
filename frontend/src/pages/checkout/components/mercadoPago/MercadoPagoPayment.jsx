import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { initMercadoPago, CardPayment } from "@mercadopago/sdk-react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import { processMPPayment } from "../../../../services/orders.js";
import { getDiscountDetails } from "../../../../functions/price.js";

initMercadoPago(import.meta.env.VITE_MERCADO_PAGO_PUBLIC_KEY, { locale: "es-AR" });

export function MercadoPagoPayment({ orderId }) {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cart = useSelector((state) => state.cart);
  const products = useSelector((state) => state.products);
  const { shippingPrice } = useSelector((state) => state.delivery);

  useEffect(() => {
    if (!orderId) navigate("/carrito");
  }, [orderId, navigate]);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  const totalAmount = useMemo(() => {
    const subtotal = cart.reduce((total, cartItem) => {
      const product = products.find((p) => p.id === cartItem.id);
      if (!product) return total;
      const { discountedPrice } = getDiscountDetails(product.price, product.discount_percentage);
      return total + discountedPrice * cartItem.quantity;
    }, 0);
    return Number((subtotal + Number(shippingPrice || 0)).toFixed(2));
  }, [cart, products, shippingPrice]);

  const handleSubmit = async (formData) => {
    try {
      const result = await processMPPayment(orderId, formData);
      if (result.status === "approved") {
        setIsModalOpen(false);
        navigate(`/pago/exitoso?payment_id=${result.id}&status=${result.status}`);
      } else if (result.status === "rejected") {
        setIsModalOpen(false);
        navigate(`/pago/rechazado?payment_id=${result.id}&status=${result.status}`);
      } else {
        toast("El pago quedó pendiente de confirmación.");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (!orderId || totalAmount <= 0) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl text-sm font-semibold cursor-pointer transition-colors"
      >
        Pagar
      </button>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white w-full max-w-lg rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Completar pago</h3>
                <p className="mt-1.5 bg-blue-50 border border-blue-100 rounded-xl px-3 py-2 text-xs text-blue-900">
                  Prueba — Titular: <span className="font-mono font-semibold">APRO</span> · Tarjeta:{" "}
                  <span className="font-mono font-semibold">5031 7557 3453 0604</span> · Vto:{" "}
                  <span className="font-mono font-semibold">11/30</span> · CVV:{" "}
                  <span className="font-mono font-semibold">123</span>
                </p>
              </div>
              <button
                type="button"
                aria-label="Cerrar"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <CardPayment
              initialization={{
                amount: totalAmount,
                payer: {
                  firstName: "APRO",
                  email: "test@hotmail.com",
                },
              }}
              onSubmit={handleSubmit}
              onError={(error) => {
                console.error(error);
                toast.error("Error al cargar el formulario de pago.");
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
