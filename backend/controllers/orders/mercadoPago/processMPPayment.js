import { MercadoPagoConfig, Payment } from "mercadopago";
import pool from "../../../database/db.connection.js";

export async function processMPPayment(req, res) {
  const { orderId, formData } = req.body;

  if (!orderId || !formData?.token || !formData?.payment_method_id) {
    return res.status(400).json({ message: "Faltan datos requeridos para procesar el pago." });
  }

  try {
    const orderResult = await pool.query(
      "SELECT state, shipping_price FROM orders WHERE id = $1",
      [orderId],
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ message: "Orden no encontrada" });
    }

    const { state: orderState, shipping_price: shippingPrice } = orderResult.rows[0];
    if (["approved", "rejected"].includes(orderState)) {
      return res.status(400).json({
        message: "La orden ya tiene un estado final y no se puede volver a pagar.",
      });
    }

    const orderProductsResult = await pool.query(
      "SELECT quantity, unit_price FROM order_products WHERE order_id = $1",
      [orderId],
    );

    if (orderProductsResult.rows.length === 0) {
      return res.status(404).json({ message: "No se encontraron productos para esta orden" });
    }

    const subtotal = orderProductsResult.rows.reduce(
      (acc, op) => acc + Number(op.unit_price) * Number(op.quantity),
      0,
    );
    const totalAmount = Number((subtotal + Number(shippingPrice || 0)).toFixed(2));

    const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN });
    const payment = new Payment(client);

    const paymentBody = {
      transaction_amount: totalAmount,
      token: formData.token,
      description: `Pedido #${orderId.slice(0, 8)} - Súper Online`,
      installments: Number(formData.installments) || 1,
      payment_method_id: formData.payment_method_id,
      payer: formData.payer,
      external_reference: orderId,
    };

    if (formData.issuer_id) {
      paymentBody.issuer_id = Number(formData.issuer_id);
    }

    if (process.env.MP_NOTIFICATION_URL?.startsWith("https://")) {
      paymentBody.notification_url = process.env.MP_NOTIFICATION_URL;
    }

    const resultMP = await payment.create({ body: paymentBody });

    if (resultMP.status === "approved" || resultMP.status === "rejected") {
      await pool.query("UPDATE orders SET state = $1 WHERE id = $2", [resultMP.status, orderId]);
    }

    return res.status(200).json({
      id: resultMP.id,
      status: resultMP.status,
      status_detail: resultMP.status_detail,
    });
  } catch (error) {
    console.error("Error procesando pago MP:", error);
    return res.status(500).json({
      message: error?.message || "Ocurrió un error al procesar el pago.",
    });
  }
}

