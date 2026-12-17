import pool from "../../database/db.connection.js"

export async function clearCart(req, res) {
    const cartId = req.cartId

    try {
        await pool.query(
            "DELETE FROM cart_products WHERE cart_id = $1 RETURNING *",
            [cartId]
        )

        return res.status(200).json({ message: "Carrito vaciado con éxito" })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Ha ocurrido un error al vaciar el carrito" })
    }
}
