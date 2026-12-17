import pool from "../../database/db.connection.js"

export async function updateCartItemQuantity(req, res) {
    const { productId } = req.params
    const { quantity } = req.body
    // Obtener cartId del middleware (establecido desde cookies) o del body como fallback
    const cartId = req.cartId || req.body?.cart_id

    if (!productId || quantity <= 0) {
        return res.status(400).json({ message: "Datos incompletos" })
    }

    if (!cartId) {
        return res.status(400).json({ message: "No se tiene un carrito activo" })
    }

    try {
        const result = await pool.query(
            "UPDATE cart_products SET quantity = $1 WHERE cart_id = $2 AND product_id = $3 RETURNING *",
            [quantity, cartId, productId]
        )

        if (result.rows.length === 0) {
            return res.status(400).json({ message: "No se ha podido actualizar el producto" })
        }

        return res.status(200).json({ message: "Producto actualizado con éxito" })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Ha ocurrido un error al actualizar el producto" })
    }
}