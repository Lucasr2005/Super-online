import pool from "../../database/db.connection.js"
import jwt from "jsonwebtoken";

export async function removeItemFromCart(req, res) {
    const { auth_token } = req.cookies
    const { productId } = req.params
    const { cart_id } = req.body
    if (!productId) {
        return res.status(400).json({ message: "Datos incompletos" })
    }

    try {
        let userId = null
        let targetCartId = cart_id

        if (auth_token) {
            try {
                const decoded = jwt.verify(auth_token, process.env.JWT_SECRET);
                if (decoded.id) {
                    userId = decoded.id
                }
            } catch (e) {
                // Token inválido, continuar como invitado
            }
        }

        if (userId) {
            const cartResult = await pool.query(
                "SELECT id FROM cart WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1",
                [userId]
            )
            if (cartResult.rows.length === 0) {
                return res.status(404).json({ message: "Carrito no encontrado" })
            }
            targetCartId = cartResult.rows[0].id
        } else if (!targetCartId) {
            return res.status(400).json({ message: "Se requiere cart_id para usuarios no autenticados" })
        }

        const result = await pool.query(
            "DELETE FROM cart_products WHERE cart_id = $1 AND product_id = $2 RETURNING *",
            [targetCartId, productId]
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