import { useEffect, useState } from "react";
import { Package } from "lucide-react";
import { getOrderProducts, getUserOrders } from "../../services/orders.js";
import { Order } from "./components/order.jsx";
import { OrderDetails } from "./components/orderDetails.jsx";

export function Orders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderProducts, setOrderProducts] = useState([]);

  useEffect(() => {
    getUserOrders().then((res) => setOrders(res.reverse()));
  }, []);

  useEffect(() => {
    if (!selectedOrder) {
      document.body.style.overflow = "auto";
      return;
    } else {
      document.body.style.overflow = "hidden";
    }
    getOrderProducts(selectedOrder.id).then((res) => setOrderProducts(res));
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedOrder]);

  const handleClose = () => {
    setSelectedOrder(null);
    setOrderProducts([]);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-10">
      <OrderDetails
        order={selectedOrder}
        orderProducts={orderProducts}
        handleClose={handleClose}
      />

      <div className="flex items-baseline justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Mis pedidos</h1>
        {orders.length > 0 && (
          <span className="text-sm text-gray-500">
            {orders.length} {orders.length === 1 ? "pedido" : "pedidos"}
          </span>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-10 text-center flex flex-col items-center gap-3">
          <Package
            size={40}
            className="text-gray-300"
          />
          <p className="text-gray-600 font-medium">Todavía no realizaste ningún pedido.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
          {orders.map((order) => (
            <Order
              key={order.id}
              order={order}
              setSelectedOrder={setSelectedOrder}
            />
          ))}
        </div>
      )}
    </section>
  );
}
