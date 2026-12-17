import pool from "../../database/db.connection.js"

export async function getCart(req, res) {
    try {
        const cartId = req.cartId

        const cart = await pool.query(
            "SELECT p.product_id as id, p.quantity FROM cart_products AS p WHERE p.cart_id = $1",
            [cartId]
        )

        return res.status(200).json(cart.rows);
    } catch (error) {
        console.error("Error al obtener el carrito:", error);
        return res.status(500).json({ message: "Error interno al obtener el carrito." });
    }
}
