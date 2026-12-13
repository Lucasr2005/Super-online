import { Calendar, MapPin, ChevronRight } from "lucide-react";
import { STATE_COLORS, OrderStateTag } from "./orderStateTag.jsx";

export function Order({ order, setSelectedOrder }) {
  const formattedDate = new Intl.DateTimeFormat("es-ES", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).format(new Date(order.created_at));

  const stateColor = STATE_COLORS[order.state?.toLowerCase()] || "#CBD5E1";

  return (
    <article
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 border-l-4 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
      style={{ borderLeftColor: stateColor }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-gray-900">Pedido #{order.id.slice(0, 8)}</h2>
          <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1">
            <Calendar size={14} className="shrink-0" />
            <span>{formattedDate}</span>
          </p>
        </div>
        <OrderStateTag state={order.state} />
      </div>

      {order.delivery_address && (
        <p className="text-sm text-gray-600 flex items-center gap-1.5 min-w-0">
          <MapPin size={15} className="shrink-0 text-gray-400" />
          <span className="truncate">{order.delivery_address}</span>
        </p>
      )}

      <div className="pt-3 border-t border-gray-100 flex justify-end">
        <button
          type="button"
          className="inline-flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors w-full sm:w-auto"
          onClick={() => setSelectedOrder(order)}
        >
          <span>Ver detalles</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </article>
  );
}
