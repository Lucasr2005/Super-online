import pool from "../../database/db.connection.js";

export async function getOrder(req, res) {
    const { orderId } = req.params
    if (!orderId) {
        return res.status(401).json({ message: "Datos incompletos." });
    }

    try {
        const result = await pool.query("SELECT * FROM orders WHERE id=$1", [orderId]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "No se ha encontrado la orden" });
        }
        return res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error("Error al buscar la orden:", error);
        return res.status(500).json({ message: "Error interno al buscar la orden" });
    }
}