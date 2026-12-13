import { useState } from "react";
import { OrderByOption } from "./OrderByOption";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowUpNarrowWide,
  ArrowDownWideNarrow,
  ArrowUpAZ,
  ArrowDownZA,
  ChevronDown,
  Check,
} from "lucide-react";

const ORDER_OPTIONS = [
  { label: "Precio ascendente", value: "priceAsc", icon: ArrowUpNarrowWide },
  { label: "Precio descendente", value: "priceDesc", icon: ArrowDownWideNarrow },
  { label: "Nombre ascendente", value: "nameAsc", icon: ArrowUpAZ },
  { label: "Nombre descendente", value: "nameDesc", icon: ArrowDownZA },
];

export function OrderBy() {
  const dispatch = useDispatch();
  const { orderBy } = useSelector((state) => state.filters);
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = ORDER_OPTIONS.find((opt) => opt.value === orderBy);

  const handleChangeOption = (e) => {
    dispatch({ type: "@filters/setOrderBy", payload: e.target.value });
  };

  const handleSelectDesktop = (value) => {
    dispatch({ type: "@filters/setOrderBy", payload: value });
    setIsOpen(false);
  };

  return (
    <div className="mt-4">
      <h3 className="text-base font-semibold text-gray-900 mb-3 lg:hidden">Ordenar por</h3>

      {/* Mobile: grilla 2x2 */}
      <form className="grid grid-cols-2 gap-2.5 lg:hidden">
        {ORDER_OPTIONS.map((option) => (
          <OrderByOption
            key={option.value}
            label={option.label}
            name="order"
            value={option.value}
            icon={option.icon}
            onChange={handleChangeOption}
            orderBy={orderBy}
          />
        ))}
      </form>

      {/* Desktop: desplegable */}
      <div className="hidden lg:block relative">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-gray-200 bg-white hover:border-gray-300 text-sm cursor-pointer transition-colors"
        >
          <span className="truncate text-gray-700">
            Ordenar por{" "}
            <strong className="font-semibold text-gray-900">
              {selectedOption ? selectedOption.label : ""}
            </strong>
          </span>
          <ChevronDown
            size={18}
            className={`shrink-0 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isOpen && (
          <ul className="absolute left-0 top-full mt-1.5 w-full bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-20">
            {ORDER_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isSelected = orderBy === option.value;
              return (
                <li key={option.value}>
                  <button
                    type="button"
                    onClick={() => handleSelectDesktop(option.value)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 text-sm text-left cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-blue-50/70 text-blue-700 font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon
                        size={16}
                        className="shrink-0"
                      />
                      {option.label}
                    </span>
                    {isSelected && (
                      <Check
                        size={16}
                        className="shrink-0 text-blue-600"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
