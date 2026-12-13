import { Summary } from "../../components/Summary.jsx";
import { Products } from "./components/products.jsx";
import { MercadoPagoPayment } from "./components/mercadoPago/MercadoPagoPayment.jsx";
import { useSelector } from "react-redux";
import { MapPin, Lock } from "lucide-react";

function Checkout() {
  const orderId = new URLSearchParams(window.location.search).get("orderId");
  const { address, isAddressSet } = useSelector((state) => state.delivery);

  return (
    <section className="max-w-xl mx-auto px-4 py-6 md:py-10">
      <div className="text-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Finalizar compra</h1>
        {orderId && (
          <span className="inline-block mt-1.5 text-xs font-mono font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
            Orden #{orderId.slice(0, 8)}
          </span>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-6 space-y-5">
        <h2 className="text-lg font-semibold text-gray-900">Resumen del pedido</h2>

        {isAddressSet && (
          <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2.5 text-sm text-gray-700">
            <MapPin size={16} className="shrink-0 text-gray-400" />
            <span>
              Enviar a:{" "}
              <strong className="font-medium text-gray-900">
                {address.street}, {address.houseNumber}
              </strong>
            </span>
          </div>
        )}

        <Products />

        <hr className="border-gray-100" />

        <Summary />
      </div>

      <div className="mt-5">
        <MercadoPagoPayment orderId={orderId} />
        <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5 mt-3">
          <Lock size={12} />
          <span>Pago seguro procesado con Mercado Pago</span>
        </p>
      </div>
    </section>
  );
}

export default Checkout;
