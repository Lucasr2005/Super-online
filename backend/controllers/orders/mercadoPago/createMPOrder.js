import { MercadoPagoConfig, Preference } from 'mercadopago';
import pool from "../../../database/db.connection.js";

export async function createMPOrder(req, res) {
    const { shippingPrice, orderId } = req.body;
    if (!shippingPrice || !orderId) {
        return res.status(400).json({ message: "Faltan datos requeridos: precio de envío o ID de la orden." });
    }

    // Evitar crear una preference si la orden ya tiene un estado final
    const orderStateResult = await pool.query("SELECT state FROM orders WHERE id = $1", [orderId]);
    if (orderStateResult.rows.length === 0) {
        return res.status(404).json({ message: "Orden no encontrada" });
    }
    const orderState = orderStateResult.rows[0].state;
    const finalStates = ["approved", "rejected"];
    if (finalStates.includes(orderState)) {
        return res.status(400).json({ message: "La orden ya tiene un estado final y no se puede volver a pagar." });
    }

    try {
        // Obtener productos y cantidades REALES de la orden guardada en la DB
        // (no confiar en el carrito del frontend, que puede ser manipulado)
        const orderProductsResult = await pool.query(
            `SELECT op.product_id, p.name, op.quantity, op.unit_price 
             FROM order_products op 
             JOIN products p ON p.id = op.product_id 
             WHERE op.order_id = $1`,
            [orderId]
        );

        if (orderProductsResult.rows.length === 0) {
            return res.status(404).json({ message: "No se encontraron productos para esta orden" });
        }

        const items = orderProductsResult.rows.map((op) => ({
            title: op.name,
            quantity: op.quantity,
            unit_price: Number(op.unit_price),
            currency_id: "ARS",
        }));

        // Agregar costo de envío
        items.push({
            title: "Envío",
            quantity: 1,
            unit_price: Number(shippingPrice),
            currency_id: "ARS",
        });

        const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN });
        const preference = new Preference(client);

        const resultMP = await preference.create({
            body: {
                items,
                notification_url: process.env.MP_NOTIFICATION_URL,
                back_urls: {
                    success: process.env.MP_SUCCESS,
                    failure: process.env.MP_FAILURE,
                    pending: process.env.MP_PENDING
                },
                auto_return: "approved",
                external_reference: orderId,
            }
        });
        if (!resultMP) {
            return res.status(500).send("Ha ocurrido un error al crear la orden");
        }
        return res.status(200).json({ preference_id: resultMP.id });
    } catch (error) {
        console.error(error);
        res.status(500).send("Ha ocurrido un error interno al crear la orden");
    }
}