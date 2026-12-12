import { useMemo } from "react";
import { useSelector } from "react-redux";
import { displayProducts } from "../../../functions/display.products.jsx";

export function OnSaleProducts() {
  const products = useSelector((state) => state.products);

  const onSaleProducts = useMemo(() => {
    return products.filter((p) => p.discount_percentage > 0 && !p.is_featured).slice(0, 10);
  });

  return (
    <section className="py-8  md:mx-auto  md:max-w-2/3">
      <h2 className="text-2xl font-semibold mb-6 text-center ">Productos en descuento</h2>
      <div className="flex gap-x-5 py-4  ml-5 md:ml-0 overflow-x-auto *:shrink-0">
        {displayProducts(onSaleProducts)}
      </div>
    </section>
  );
}
