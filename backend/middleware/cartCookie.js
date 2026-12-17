import pool from "../database/db.connection.js"
import jwt from "jsonwebtoken"

/**
 * Middleware para obtener o crear el carrito del usuario.
 *
 * Reglas:
 * - Usuario logueado: usa/crea su carrito vinculado al user_id
 * - Usuario invitado: si existe cookie cart_id, usa ese carrito (sin importar user_id);
 *   si no existe, crea uno nuevo con user_id = NULL
 *
 * Agrega req.cartId y req.userId al request.
 */
export async function cartCookieMiddleware(req, res, next) {
    const { auth_token } = req.cookies
    const { cart_id } = req.cookies

    try {
        let userId = null
        let targetCartId = null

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
            const userCartResult = await pool.query(
                "SELECT id FROM cart WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1",
                [userId]
            )
            const hasUserCart = userCartResult.rows.length > 0
            const userCartId = hasUserCart ? userCartResult.rows[0].id : null

            let cookieCartId = null
            if (cart_id) {
                const cookieCartResult = await pool.query(
                    "SELECT id FROM cart WHERE id = $1",
                    [cart_id]
                )
                if (cookieCartResult.rows.length > 0) {
                    cookieCartId = cookieCartResult.rows[0].id
                }
            }

            if (hasUserCart && cookieCartId && cookieCartId !== userCartId) {
                await pool.query("DELETE FROM cart_products WHERE cart_id = $1", [userCartId])
                await pool.query("DELETE FROM cart WHERE id = $1", [userCartId])
                await pool.query("UPDATE cart SET user_id = $1 WHERE id = $2", [userId, cookieCartId])
                targetCartId = cookieCartId
            }
            else if (hasUserCart) {
                targetCartId = userCartId
            }
            else if (!hasUserCart && cookieCartId) {
                await pool.query("UPDATE cart SET user_id = $1 WHERE id = $2", [userId, cookieCartId])
                targetCartId = cookieCartId
            }
            else {
                const newCart = await pool.query(
                    "INSERT INTO cart (user_id) VALUES ($1) RETURNING id",
                    [userId]
                )
                targetCartId = newCart.rows[0].id
            }

            res.cookie("cart_id", targetCartId, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 30 * 24 * 60 * 60 * 1000
            })

            req.cartId = targetCartId
            req.userId = userId
            return next()
        }

        if (cart_id) {
            const cartResult = await pool.query(
                "SELECT id FROM cart WHERE id = $1",
                [cart_id]
            )
            if (cartResult.rows.length > 0) {
                req.cartId = cart_id
                req.userId = null
                return next()
            }
        }

        const newCart = await pool.query(
            "INSERT INTO cart (user_id) VALUES ($1) RETURNING id",
            [null]
        )
        targetCartId = newCart.rows[0].id

        res.cookie("cart_id", targetCartId, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 30 * 24 * 60 * 60 * 1000
        })

        req.cartId = targetCartId
        req.userId = null
        next()

    } catch (error) {
        console.error("Error en cartCookieMiddleware:", error)
        return res.status(500).json({ message: "Error al gestionar el carrito" })
    }
}

export default cartCookieMiddleware