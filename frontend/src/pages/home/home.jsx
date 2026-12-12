import { Categories } from "./components/categories.jsx";
import { Hero } from "./components/hero.jsx";
import { FeaturedProducts } from "./components/featuredProducts.jsx";
import { OnSaleProducts } from "./components/onSaleProducts.jsx";
function Home() {
  return (
    <div className="flex flex-col gap-y-10">
      <Hero />
      <Categories />
      <FeaturedProducts />
      <OnSaleProducts />
    </div>
  );
}

export default Home;
