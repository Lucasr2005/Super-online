import { useSelector } from "react-redux";
import { Category } from "./category.jsx";

export function Categories() {
  const categories = useSelector((state) => state.categories);
  const products = useSelector((state) => state.products);

  const categoryCounts = products.reduce((acc, product) => {
    const { category } = product;
    if (category) {
      acc[category] = (acc[category] || 0) + 1;
    }
    return acc;
  }, {});
  return (
    <section className="py-8 md:mx-auto md:max-w-2/3">
      <h2 className="text-2xl font-semibold mb-6 text-center ">Explora por categoría</h2>
      {categories.length > 0 ? (
        <div className="flex ml-5 md:ml-0 md:justify-center gap-x-5 py-4 overflow-x-auto *:shrink-0">
          {categories.map((category) => (
            <Category
              key={category.id}
              category={category.name}
              count={categoryCounts[category.name]}
              id={category.id}
            />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-center py-4">No hay categorías para mostrar.</p>
      )}
    </section>
  );
}
