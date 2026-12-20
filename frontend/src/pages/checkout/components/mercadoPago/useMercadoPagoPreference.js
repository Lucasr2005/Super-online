import { useEffect, useState } from "react";
import { createMPOrder } from "../../../../services/orders.js";

export function useMercadoPagoPreference({ orderProducts, shippingPrice, orderId }) {
    const [preferenceId, setPreferenceId] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (orderProducts.length > 0 && shippingPrice > 0) {
            setIsLoading(true);
            setError(null);
            setPreferenceId(null);

            createMPOrder(shippingPrice, orderId)
                .then((response) => {
                    if (response?.preference_id) {
                        setPreferenceId(response.preference_id);
                    } else {
                        setError(new Error("No se pudo generar la preferencia de pago."));
                    }
                })
                .catch((err) => {
                    console.error("Error creating Mercado Pago preference:", err);
                    const message = err?.message || String(err) || "Ocurrió un error al crear la orden.";
                    setError(new Error(message));
                })
                .finally(() => {
                    setIsLoading(false);
                });
        } else {
            setPreferenceId(null);
        }
    }, [orderProducts, shippingPrice, orderId]);

    return { preferenceId, error, isLoading };
}