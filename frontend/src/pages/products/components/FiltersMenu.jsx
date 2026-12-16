import { useMemo } from "react";
import { DisplayCategory } from "./DisplayCategory";
import { useDispatch } from "react-redux";
import { OrderBy } from "./OrderBy.jsx";
import { useEffect } from "react";

const CATEGORIES = ["Sub-categoría", "Marca"];

export function FiltersMenu({ products }) {
  const filterOptions = useMemo(() => {
    if (!products || products.length === 0) {
      return {};
    }

    const subCategories = [...new Set(products.map((p) => p.sub_category))];
    const brands = [...new Set(products.map((p) => p.brand))];

    return { subCategories, brands };
  }, [products]);

  useEffect(() => {
    const isMobile = window.innerWidth < 1024;

    if (isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const dispatch = useDispatch();
  const setSubCategory = (category) => {
    dispatch({ type: "@filters/setSubCategory", payload: category });
  };
  const setBrand = (brand) => {
    dispatch({ type: "@filters/setBrand", payload: brand });
  };

  return (
    <section className="w-full h-[91vh] bg-white absolute z-10 flex flex-col lg:relative lg:w-1/4 lg:h-fit lg:rounded-xl lg:shadow-[0px_4px_12px_0px_rgba(0,_0,_0,_0.08)] lg:border lg:border-gray-100">
      <div className="px-4 py-3.5 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-900">Filtros y orden</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6 lg:overflow-visible">
        <OrderBy />
        <DisplayCategory
          key={CATEGORIES[0]}
          category={CATEGORIES[0]}
          options={filterOptions.subCategories}
          setOption={setSubCategory}
        />
        <DisplayCategory
          key={CATEGORIES[1]}
          category={CATEGORIES[1]}
          options={filterOptions.brands}
          setOption={setBrand}
        />
      </div>

      <div className="px-4 py-3 border-t border-gray-200 bg-white flex items-center gap-3 lg:rounded-b-xl sticky bottom-0 z-10 lg:static lg:z-auto">
        <button
          type="button"
          onClick={() => dispatch({ type: "@filters/clearFilters" })}
          className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900 cursor-pointer"
        >
          Limpiar
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: "@filters/setDisplay", payload: false })}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-4 rounded-xl cursor-pointer transition-colors lg:hidden"
        >
          Aplicar filtros
        </button>
      </div>
    </section>
  );
}
