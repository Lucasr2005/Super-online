import pool from "../../database/db.connection.js"

export async function addItemToCart(req, res) {
    const { product_id, quantity } = req.body
    const cartId = req.cartId

    if (!product_id || quantity <= 0) {
        return res.status(400).json({ message: "Datos incompletos" })
    }

    try {
        const existing = await pool.query(
            "SELECT id, quantity FROM cart_products WHERE cart_id = $1 AND product_id = $2",
            [cartId, product_id]
        )

        let result
        if (existing.rows.length > 0) {
            const newQty = Number(existing.rows[0].quantity) + Number(quantity)
            result = await pool.query(
                "UPDATE cart_products SET quantity = $1 WHERE id = $2 RETURNING *",
                [newQty, existing.rows[0].id]
            )
        } else {
            result = await pool.query(
                "INSERT INTO cart_products (product_id, quantity, cart_id) VALUES ($1, $2, $3) RETURNING *",
                [product_id, quantity, cartId]
            )
        }

        if (result.rows.length === 0) {
            return res.status(400).json({ message: "No se ha podido insertar el producto" })
        }

        return res.status(200).json({ message: "Producto insertado con éxito", cart_id: cartId })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Ha ocurrido un error al insertar el producto" })
    }
}
