import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { X, Home, Building2, MapPin } from "lucide-react";

export function ShippingAddressForm({ onClose }) {
  const [formData, setFormData] = useState(useSelector((state) => state.delivery.address));
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.homeType) {
      toast.error("Debes seleccionar un tipo de vivienda (Casa o Departamento).");
      return;
    }
    dispatch({ type: "@delivery/setAddress", payload: formData });
    onClose();
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:border-blue-600 transition-colors";

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <MapPin size={18} className="text-blue-600" />
            <span>Dirección de envío</span>
          </h2>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Tipo de vivienda
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                  formData.homeType === "House"
                    ? "border-blue-600 bg-blue-50/70 text-blue-700"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                }`}
                name="homeType"
                value="House"
                onClick={() => setFormData((prev) => ({ ...prev, homeType: "House" }))}
              >
                <Home size={16} />
                <span>Casa</span>
              </button>
              <button
                type="button"
                className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                  formData.homeType === "Apartment"
                    ? "border-blue-600 bg-blue-50/70 text-blue-700"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                }`}
                name="homeType"
                value="Apartment"
                onClick={() => setFormData((prev) => ({ ...prev, homeType: "Apartment" }))}
              >
                <Building2 size={16} />
                <span>Departamento</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label htmlFor="street" className="block text-sm font-medium text-gray-700 mb-1">
                Calle
              </label>
              <input
                id="street"
                className={inputClass}
                type="text"
                name="street"
                placeholder="Ej: Av. Siempre Viva"
                value={formData.street || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="houseNumber" className="block text-sm font-medium text-gray-700 mb-1">
                Número
              </label>
              <input
                id="houseNumber"
                className={inputClass}
                type="number"
                name="houseNumber"
                placeholder="123"
                value={formData.houseNumber || ""}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {formData.homeType === "Apartment" && (
            <div>
              <label htmlFor="apartment" className="block text-sm font-medium text-gray-700 mb-1">
                Departamento / Piso
              </label>
              <input
                id="apartment"
                className={inputClass}
                type="text"
                name="apartment"
                placeholder="Ej: 4B"
                value={formData.apartment || ""}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
              Ciudad
            </label>
            <input
              id="city"
              className={inputClass}
              type="text"
              name="city"
              placeholder="Ej: Buenos Aires"
              value={formData.city || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="instruction" className="block text-sm font-medium text-gray-700 mb-1">
              Instrucciones (opcional)
            </label>
            <textarea
              id="instruction"
              rows={2}
              className={`${inputClass} resize-none`}
              name="instruction"
              maxLength={100}
              placeholder="Ej: No hay timbre, aplaudir."
              value={formData.instruction || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <footer className="px-5 py-4 border-t border-gray-100 bg-gray-50 flex items-center gap-3">
          <button
            className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900 cursor-pointer"
            type="button"
            onClick={onClose}
          >
            Volver
          </button>
          <button
            className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl text-sm font-semibold text-white px-5 py-2.5 cursor-pointer transition-colors"
            type="submit"
          >
            Guardar dirección
          </button>
        </footer>
      </form>
    </div>
  );
}
