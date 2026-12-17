import pool from "../../database/db.connection.js"

export async function removeItemFromCart(req, res) {
    const { productId } = req.params
    // Obtener cartId del middleware (establecido desde cookies) o del body como fallback
    const cartId = req.cartId || req.body?.cart_id

    if (!productId) {
        return res.status(400).json({ message: "Datos incompletos" })
    }

    if (!cartId) {
        return res.status(400).json({ message: "No se tiene un carrito activo" })
    }

    try {
        const result = await pool.query(
            "DELETE FROM cart_products WHERE cart_id = $1 AND product_id = $2 RETURNING *",
            [cartId, productId]
        )

        if (result.rows.length === 0) {
            return res.status(400).json({ message: "No se ha podido eliminar el producto" })
        }

        return res.status(200).json({ message: "Producto eliminado con éxito" })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Ha ocurrido un error al eliminar el producto" })
    }
}