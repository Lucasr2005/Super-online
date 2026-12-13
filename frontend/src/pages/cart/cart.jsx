import { useSelector } from "react-redux";
import { Product } from "./components/product.jsx";
import { ShippingAddress } from "./components/ShippingAddress.jsx";
import { CartSummary } from "./components/CartSummary.jsx";
import { CartEmpty } from "./components/cartEmpty.jsx";

function Cart() {
  const products = useSelector((state) => state.products);
  const cart = useSelector((state) => state.cart);

  if (!cart || cart.length === 0 || !products) return <CartEmpty />;

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-10">
      <div className="flex items-baseline justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Mi carrito</h1>
        <span className="text-sm text-gray-500">
          {totalItems} {totalItems === 1 ? "producto" : "productos"}
        </span>
      </div>

      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
        <div className="flex flex-col gap-3.5 lg:col-span-7 xl:col-span-8">
          {cart.map((p) => {
            const product = products.find((item) => item.id === p.id);
            return (
              product && (
                <Product
                  key={p.id}
                  id={p.id}
                  img_name={product.img_name}
                  name={product.name}
                  price={product.price}
                  discount_percentage={product.discount_percentage}
                  quantity={p.quantity}
                />
              )
            );
          })}
        </div>

        <aside className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100 lg:col-span-5 xl:col-span-4 lg:sticky lg:top-6">
          <ShippingAddress />
          <CartSummary />
        </aside>
      </div>
    </section>
  );
}

export default Cart;
