export function OrderByOption({ label, name, value, onChange, orderBy, icon: Icon }) {
  const isSelected = orderBy === value;

  return (
    <label
      htmlFor={value}
      className={`flex items-center justify-between gap-2 p-3 rounded-xl border cursor-pointer transition-colors ${
        isSelected
          ? "border-blue-600 bg-blue-50/70"
          : "border-gray-200 bg-white hover:border-gray-300"
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        {Icon && <Icon size={18} className="shrink-0 text-gray-600" />}
        <span className="text-sm font-medium text-gray-800 leading-tight">{label}</span>
      </div>
      <input
        type="radio"
        name={name}
        id={value}
        value={value}
        onChange={onChange}
        checked={isSelected}
        className="w-4 h-4 shrink-0 accent-blue-600 cursor-pointer"
      />
    </label>
  );
}
