import { DisplayOptions } from "./DisplayOptions";

export function DisplayCategory({ category, options, setOption }) {
  return (
    <div key={category} className="mt-6">
      <h3 className="text-base font-semibold text-gray-900 capitalize mb-3">{category}</h3>
      <DisplayOptions options={options} setOption={setOption} name={category} />
    </div>
  );
}
