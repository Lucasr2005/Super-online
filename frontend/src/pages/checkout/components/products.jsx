import { Product } from "./product.jsx";
import { useSelector } from "react-redux";
export function Products({ orderProducts }) {
  const products = useSelector((state) => state.products);
  if (!orderProducts || !products) return "No se han encontrado productos";
  return (
    <section className="flex flex-col gap-2">
      {orderProducts.map((p) => {
        const product = products.find((product) => product.id === p.product_id);
        return (
          product && (
            <Product
              key={p.product_id}
              id={p.product_id}
              image_url={product.image_url}
              name={p.name || product.name}
              price={p.unit_price}
              quantity={p.quantity}
              discount_percentage={product.discount_percentage}
            />
          )
        );
      })}
    </section>
  );
}
