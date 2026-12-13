import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { displayProducts } from "../functions/display.products.jsx";

export function ProductCarousel({ title, products }) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [products, updateScrollButtons]);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.8, 240);
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <section className="md:mx-auto md:max-w-3/4 md:w-3/4">
      <h2 className="text-2xl font-semibold mb-3 text-center md:text-left">{title}</h2>
      <div className="relative">
        {canScrollLeft && (
          <button
            type="button"
            aria-label="Anterior"
            onClick={() => scroll(-1)}
            className="hidden md:flex items-center justify-center absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="flex gap-x-5 py-4 ml-5 md:ml-0 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden *:shrink-0"
        >
          {displayProducts(products)}
        </div>
        {canScrollRight && (
          <button
            type="button"
            aria-label="Siguiente"
            onClick={() => scroll(1)}
            className="hidden md:flex items-center justify-center absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </section>
  );
}
