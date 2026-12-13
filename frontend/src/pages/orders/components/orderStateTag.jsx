export const STATE_COLORS = {
  approved: "#10B981",
  pending: "#F59E0B",
  rejected: "#EF4444",
};

const STATE_STYLES = {
  approved: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  rejected: "bg-red-100 text-red-700",
};

const STATE_LABELS = {
  approved: "Aprobado",
  pending: "Pendiente",
  rejected: "Rechazado",
};

export function OrderStateTag({ state }) {
  const key = state?.toLowerCase();
  const style = STATE_STYLES[key] || "bg-gray-100 text-gray-700";

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold w-fit ${style}`}>
      {STATE_LABELS[key] || state}
    </span>
  );
}
