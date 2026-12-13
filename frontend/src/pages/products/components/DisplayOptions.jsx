import { useSelector } from "react-redux";

export function DisplayOptions({ options, setOption, name }) {
  const subCategory = useSelector((state) => state.filters.subCategory);
  const brand = useSelector((state) => state.filters.brand);

  if (!options || options.length === 0) {
    return <p className="text-sm text-gray-500">No se han encontrado opciones</p>;
  }

  const handleChange = (e) => {
    setOption(e.target.value);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isChecked = subCategory.includes(option) || brand.includes(option);
        return (
          <label
            key={option}
            htmlFor={`${name}-${option}`}
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
              isChecked
                ? "border-blue-600 bg-blue-50/70 text-gray-900"
                : "border-gray-200 bg-white text-gray-800 hover:border-gray-300"
            }`}
          >
            <input
              className="w-4 h-4 accent-blue-600 cursor-pointer"
              type="checkbox"
              name={name}
              id={`${name}-${option}`}
              value={option}
              onChange={handleChange}
              checked={isChecked}
            />
            <span>{option}</span>
          </label>
        );
      })}
    </div>
  );
}
