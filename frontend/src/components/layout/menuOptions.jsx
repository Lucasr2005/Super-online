import { Link } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, LayoutGrid, ShoppingCart, Package } from "lucide-react";
import { handleSetSidebar } from "./functions/setSidebar.js";
import { useDispatch, useSelector } from "react-redux";
import { ShowCategories } from "./showCategories.jsx";

export function MenuOptions() {
  const [displayCategories, setDisplayCategories] = useState(false);
  const { isLogged } = useSelector((state) => state.user);

  const dispatch = useDispatch();

  return (
    <nav className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
      <div>
        <button
          type="button"
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors"
          onClick={() => setDisplayCategories(!displayCategories)}
        >
          <span className="flex items-center gap-2.5">
            <LayoutGrid size={18} className="text-gray-500" />
            <span>Categorías</span>
          </span>
          <ChevronDown
            size={18}
            className={`text-gray-400 transition-transform ${displayCategories ? "rotate-180" : ""}`}
          />
        </button>
        <ShowCategories displayCategories={displayCategories} />
      </div>

      <hr className="border-gray-100 my-1" />

      <ul className="flex flex-col gap-1">
        <li>
          <Link
            to="/carrito"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-100 transition-colors"
            onClick={() => handleSetSidebar({ dispatch })}
          >
            <ShoppingCart size={18} className="text-gray-500" />
            <span>Carrito</span>
          </Link>
        </li>
        {isLogged && (
          <li>
            <Link
              to="/mis-pedidos"
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-800 hover:bg-gray-100 transition-colors"
              onClick={() => handleSetSidebar({ dispatch })}
            >
              <Package size={18} className="text-gray-500" />
              <span>Mis Pedidos</span>
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
