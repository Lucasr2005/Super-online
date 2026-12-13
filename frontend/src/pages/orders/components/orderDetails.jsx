import { useMemo } from "react";
import { useSelector } from "react-redux";
import { X, MapPin, Calendar } from "lucide-react";
import { OrderStateTag } from "./orderStateTag.jsx";
import { OrderProducts } from "./orderProducts.jsx";

export function OrderDetails({ order, orderProducts, handleClose }) {
  const products = useSelector((state) => state.products);

  const subTotal = useMemo(() => {
    if (!orderProducts?.length) return 0;
    return orderProducts.reduce((acc, product) => acc + product.unit_price * product.quantity, 0);
  }, [orderProducts]);

  if (!order) return null;

  const shippingPrice = Number(order.shipping_price) || 0;
  const formattedDate = new Intl.DateTimeFormat("es-ES", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).format(new Date(order.created_at));

  return (
    <div
      className="bg-black/60 backdrop-blur-[2px] fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="font-bold text-lg text-gray-900">
                Pedido #{order.id.slice(0, 8)}
              </h2>
              <OrderStateTag state={order.state} />
            </div>
            <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1">
              <Calendar size={13} className="shrink-0" />
              <span>{formattedDate}</span>
            </p>
          </div>
          <button
            type="button"
            aria-label="Cerrar"
            className="p-1.5 rounded-lg cursor-pointer text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={handleClose}
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {order.delivery_address && (
            <div className="bg-gray-50 rounded-xl p-3 flex items-start gap-2.5 text-sm text-gray-700">
              <MapPin size={16} className="shrink-0 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-gray-500">Dirección de entrega</p>
                <p className="text-gray-800">{order.delivery_address}</p>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
              Productos
            </h3>
            <OrderProducts
              orderProducts={orderProducts}
              products={products}
            />
          </div>
        </div>

        {/* Footer / Summary */}
        <div className="bg-gray-50 px-5 py-4 border-t border-gray-100 space-y-2 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900">${subTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Envío</span>
            <span className="font-medium text-gray-900">${shippingPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-base text-gray-900 pt-2 border-t border-gray-200">
            <span>Total</span>
            <span>${(shippingPrice + subTotal).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
