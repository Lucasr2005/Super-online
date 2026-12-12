import pool from "../../database/db.connection.js"
import { cache } from "../../cache.js"

export async function createProduct(req, res) {
    const { name, category_id, brand, price, stock, sub_category, discount_percentage, is_featured } = req.body
    if (!name || !category_id || !brand || !price || !stock || !sub_category || !discount_percentage || typeof (is_featured) == Boolean) {
        return res.status(400).json({ message: "Datos inclompletos" })
    }
    try {
        const result = await pool.query("INSERT INTO products (name, category_id, brand, price, stock, sub_category, is_featured) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $)) RETURNING *", [name, category_id, brand, price, stock, sub_category, discount_percentage, is_featured])
        if (result.rows.length === 0) {
            return res.status(400).json({ message: "No se ha podido ingresar el producto" })
        }
        if (cache.has("products")) {
            cache.del("products")
        }
        const product = result.rows[0]
        return res.status(200).json({ message: `Producto ${product.name} creado con exito` })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Ha ocurrido un error al crear el producto" })

    }
}