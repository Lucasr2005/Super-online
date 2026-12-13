import { Link } from "react-router-dom";
import { handleSetSidebar } from "./functions/setSidebar.js";
import { useDispatch, useSelector } from "react-redux";
import { Menu, ShoppingCart } from "lucide-react";

export function Header() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full h-16 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs px-3 md:px-6 flex items-center justify-between">
      <button
        type="button"
        aria-label="Abrir menú"
        onClick={() => handleSetSidebar({ dispatch })}
        className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 cursor-pointer transition-colors"
      >
        <Menu size={24} />
      </button>

      <Link
        to="/"
        className="text-blue-700 font-bold text-xl md:text-2xl tracking-tight cursor-pointer"
      >
        Súper Online
      </Link>

      <Link
        to="/carrito"
        aria-label="Ir al carrito"
        className="relative p-2 rounded-xl text-gray-700 hover:bg-gray-100 cursor-pointer transition-colors"
      >
        <ShoppingCart size={24} />
        {totalItems > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-blue-600 text-white text-[11px] font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </Link>
    </header>
  );
}
