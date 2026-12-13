import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { handleSetSidebar } from "./functions/setSidebar.js";
import { normalizeString } from "../../functions/normalizeString.js";

export function ShowCategories({ displayCategories }) {
  const categories = useSelector((state) => state.categories);
  const dispatch = useDispatch();

  if (!displayCategories || !categories) return null;

  return (
    <ul className="flex flex-col gap-0.5 pl-3 ml-4 mt-1 border-l border-gray-200">
      {categories.map((category) => (
        <li key={normalizeString(category.id)}>
          <Link
            onClick={() => handleSetSidebar({ dispatch })}
            to={`/productos/${normalizeString(category.name)}`}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          >
            {category.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
