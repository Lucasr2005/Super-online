import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { X } from "lucide-react";
import { handleSetSidebar } from "./functions/setSidebar.js";
import { Logout } from "./logout.jsx";
import { MenuOptions } from "./menuOptions.jsx";

export function SideBar() {
  const { displaySideBar } = useSelector((state) => state.layout);

  useEffect(() => {
    if (displaySideBar) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [displaySideBar]);

  const dispatch = useDispatch();

  if (!displaySideBar) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={() => handleSetSidebar({ dispatch })}
      />

      <aside className="relative z-10 w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col">
        <header className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <Link
            to="/"
            className="text-xl font-bold text-blue-700 tracking-tight"
            onClick={() => handleSetSidebar({ dispatch })}
          >
            Súper Online
          </Link>
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => handleSetSidebar({ dispatch })}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <X size={20} />
          </button>
        </header>
        <MenuOptions />
        <Logout />
      </aside>
    </div>
  );
}
