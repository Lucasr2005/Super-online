import { useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import successImg from "../../assets/images/success.png";
import { clearCart } from "../../actions/cart.actions.js";

export function Success() {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const paymentId = searchParams.get("payment_id");
  const status = searchParams.get("status");

  useEffect(() => {
    if (!paymentId || status !== "approved") {
      navigate("/");
      return;
    }

    clearCart(dispatch);
  }, [paymentId, status, dispatch, navigate]);

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 w-full max-w-md text-center flex flex-col items-center gap-5">
        <img
          src={successImg}
          alt="Pago exitoso"
          className="w-28 md:w-32"
        />

        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">¡Pago acreditado!</h1>
          <p className="text-gray-500 text-sm md:text-base mt-1">
            Gracias por tu compra. Ya estamos preparando tu pedido.
          </p>
        </div>

        <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 w-full flex justify-between items-center text-sm">
          <span className="text-emerald-700 font-medium">ID de operación</span>
          <span className="font-mono font-semibold text-emerald-800">#{paymentId}</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full pt-1">
          <Link
            to="/mis-pedidos"
            className="w-full bg-white border border-gray-200 text-gray-700 py-2.5 px-5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors text-center"
          >
            Ver mis pedidos
          </Link>
          <Link
            to="/"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-5 rounded-xl text-sm font-semibold transition-colors text-center"
          >
            Seguir comprando
          </Link>
        </div>
      </div>
    </section>
  );
}
