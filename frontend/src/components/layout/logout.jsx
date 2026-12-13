import { useDispatch, useSelector } from "react-redux";
import { handleLogout } from "./functions/logoutUser.js";
import { handleSetSidebar } from "./functions/setSidebar.js";
import { Power } from "lucide-react";

export function Logout() {
  const dispatch = useDispatch();
  const { isLogged } = useSelector((state) => state.user);
  if (!isLogged) return null;

  return (
    <div className="p-4 border-t border-gray-100">
      <button
        type="button"
        className="w-full flex justify-center items-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
        onClick={() => {
          handleLogout({ dispatch });
          handleSetSidebar({ dispatch });
        }}
      >
        <Power size={18} />
        <span>Cerrar sesión</span>
      </button>
    </div>
  );
}
