import { MercadoPagoConfig, Payment } from 'mercadopago';
import pool from "../../../database/db.connection.js";
import crypto from 'crypto';

function verifyMPSignature(req, accessToken) {
    const signature = req.headers['x-signature'];
    if (!signature) {
        return { valid: false, error: 'Missing x-signature header' };
    }

    const parts = signature.split(',');
    let ts, v1;
    for (const part of parts) {
        const [key, ...valueParts] = part.split('=');
        const value = valueParts.join('=');
        if (key === 'ts') ts = value;
        if (key === 'v1') v1 = value;
    }

    if (!ts || !v1) {
        return { valid: false, error: 'Invalid x-signature format' };
    }

    const now = Math.floor(Date.now() / 1000);
    const timestamp = parseInt(ts, 10);
    if (isNaN(timestamp) || now - timestamp > 300) {
        return { valid: false, error: 'Timestamp too old' };
    }

    const payload = `${timestamp}.${req.rawBody || ''}`;
    const expected = crypto.createHmac('sha256', accessToken).update(payload).digest('hex');

    const valid = crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(v1));
    return { valid, error: valid ? null : 'Invalid signature' };
}

export async function receiveWebhook(req, res) {
    const { body } = req;

    const signatureCheck = verifyMPSignature(req, process.env.MP_ACCESS_TOKEN);
    if (!signatureCheck.valid) {
        console.error('Webhook signature verification failed:', signatureCheck.error);
        return res.status(401).json({ message: 'No autorizado: firma no válida' });
    }

    if (body.type === "payment") {
        const paymentId = body.data.id;

        try {
            const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN });
            const payment = new Payment(client);

            const paymentDetails = await payment.get({
                id: paymentId,
            });

            const orderId = paymentDetails.external_reference;
            const status = paymentDetails.status;

            const existingOrder = await pool.query(
                "SELECT state FROM orders WHERE id = $1",
                [orderId]
            );

            if (existingOrder.rows.length === 0) {
                return res.status(404).json({ message: "Orden no encontrada" });
            }

            const currentState = existingOrder.rows[0].state;
            const finalState = "approved"

            if (finalState == currentState) {
                return res.status(200).json({ message: "La orden ya tiene un estado final." });
            }

            if (status === "approved") {
                const approved = await pool.query("UPDATE orders SET state = $1 WHERE id = $2", [status, orderId]);
                if (approved) {
                    return res.status(200).json({ message: "El pago se ha aprobado." });
                }
            }
            else if (status === "rejected") {
                const declined = await pool.query("UPDATE orders SET state = $1 WHERE id = $2", [status, orderId]);
                if (declined) {
                    return res.status(200).json({ message: "El pago se ha rechazado." });
                }
            }

        } catch (error) {
            console.error("Error al obtener detalles del pago:", error);
            return res.status(500).json({ message: "Error al procesar el webhook." });
        }
    }
    res.sendStatus(200);
}