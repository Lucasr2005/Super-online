import { useState } from "react";
import { MapPin } from "lucide-react";
import { ShippingAddressForm } from "./ShippingAddressForm";
import { useSelector } from "react-redux";

export function ShippingAddress() {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const { address, isAddressSet } = useSelector((state) => state.delivery);

  return (
    <>
      <section className="p-5">
        <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2 mb-3">
          <MapPin size={18} className="text-gray-500" />
          <span>Dirección de envío</span>
        </h2>

        {isAddressSet ? (
          <div className="bg-gray-50 rounded-xl p-3 text-sm text-gray-700 space-y-0.5">
            <p className="font-medium text-gray-900">
              {address.street}, {address.houseNumber}
            </p>
            {address.apartment && <p>Departamento {address.apartment}</p>}
            <p className="text-gray-500">{address.city}</p>
            <button
              type="button"
              className="text-blue-600 hover:underline mt-2 inline-block text-sm font-medium cursor-pointer"
              onClick={() => setIsFormVisible(true)}
            >
              Editar dirección
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="w-full bg-gray-900 hover:bg-gray-800 text-white py-2.5 px-4 rounded-xl text-sm font-medium cursor-pointer transition-colors"
            onClick={() => setIsFormVisible(true)}
          >
            Agregar dirección
          </button>
        )}
      </section>
      {isFormVisible && <ShippingAddressForm onClose={() => setIsFormVisible(false)} />}
    </>
  );
}
