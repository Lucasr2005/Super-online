import { Link } from "react-router-dom";
import { normalizeString } from "../../../functions/normalizeString.js";

export function Category({ category, count, id }) {
  const imgURL = import.meta.env.VITE_IMAGES_STORAGE + "/categories/" + id + ".png";

  return (
    <Link
      to={`/productos/${normalizeString(category)}`}
      className="group bg-card rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300 flex items-center justify-center text-center  w-40 h-14 gap-1"
    >
      <img
        className="w-9 h-9 text-primary transition-transform duration-300 group-hover:scale-110  "
        src={imgURL}
        alt=""
      />
      <div>
        <h3 className="font-semibold text-sm text-left">{category}</h3>
        <p className="text-xs text-left">
          {count} {count === 1 ? "producto" : "productos"}
        </p>
      </div>
    </Link>
  );
}
