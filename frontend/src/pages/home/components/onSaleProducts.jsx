import { useMemo } from "react";
import { useSelector } from "react-redux";
import { ProductCarousel } from "../../../components/ProductCarousel.jsx";

export function OnSaleProducts() {
  const products = useSelector((state) => state.products);

  const onSaleProducts = useMemo(() => {
    return products
      .filter((p) => p.discount_percentage > 0 && !p.is_featured)
      .sort((a, b) => b.discount_percentage - a.discount_percentage)
      .slice(0, 10);
  }, [products]);

  return (
    <ProductCarousel
      title="Productos en descuento"
      products={onSaleProducts}
    />
  );
}
