import pool from "../../database/db.connection.js"

export async function createCart(req, res) {
    const cartId = req.cartId
    const userId = req.userId

    try {
        // Si ya existe un carrito (establecido por el middleware), no crear uno nuevo
        if (cartId) {
            const existingCart = await pool.query(
                "SELECT id, user_id, created_at FROM cart WHERE id = $1",
                [cartId]
            )
            if (existingCart.rows.length > 0) {
                return res.status(200).json({
                    message: "Ya existe un carrito activo",
                    cart: existingCart.rows[0]
                })
            }
        }

        // Solo crear si no existe carrito previo
        const result = await pool.query(
            "INSERT INTO cart (user_id) VALUES ($1) RETURNING id, user_id, created_at",
            [userId]
        )

        if (result.rows.length === 0) {
            return res.status(400).json({ message: "No se ha podido crear el carrito" })
        }

        return res.status(201).json({
            message: "Carrito creado con éxito",
            cart: result.rows[0]
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Ha ocurrido un error al crear el carrito" })
    }
}