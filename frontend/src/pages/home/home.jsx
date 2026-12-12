import { Categories } from "./components/categories.jsx";
import { Hero } from "./components/hero.jsx";
import { FeaturedProducts } from "./components/featuredProducts.jsx";
function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
    </>
  );
}

export default Home;
