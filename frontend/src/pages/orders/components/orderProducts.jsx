export function OrderProducts({ orderProducts, products }) {
  if (!orderProducts || orderProducts.length === 0) {
    return <p className="text-sm text-gray-500 text-center py-4">Cargando productos...</p>;
  }

  return (
    <div className="divide-y divide-gray-100">
      {orderProducts.map((orderProduct) => {
        const product = products.find((p) => p.id === orderProduct.product_id);
        const unitPrice = Number(orderProduct.unit_price ?? product?.price ?? 0);
        const IMG_URL =
          import.meta.env.VITE_IMAGES_STORAGE + "/products/" + orderProduct.product_id + "/img";

        return (
          <div
            className="flex items-center gap-3 py-3"
            key={orderProduct.id}
          >
            <img
              src={IMG_URL}
              alt={product?.name || "Producto"}
              className="w-12 h-12 rounded-lg object-cover bg-gray-100 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {product?.name || "Producto"}
              </p>
              <p className="text-xs text-gray-500">
                {orderProduct.quantity} x ${unitPrice.toFixed(2)}
              </p>
            </div>
            <p className="text-sm font-semibold text-gray-900 shrink-0">
              ${(unitPrice * orderProduct.quantity).toFixed(2)}
            </p>
          </div>
        );
      })}
    </div>
  );
}
