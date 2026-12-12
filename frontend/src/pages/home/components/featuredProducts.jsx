import { useMemo } from "react";
import { useSelector } from "react-redux";
import { ProductCarousel } from "../../../components/ProductCarousel.jsx";

export function FeaturedProducts() {
  const products = useSelector((state) => state.products);

  const featuredProducts = useMemo(() => {
    return products.filter((p) => p.is_featured);
  }, [products]);

  return (
    <ProductCarousel
      title="Productos destacados"
      products={featuredProducts}
    />
  );
}
