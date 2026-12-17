import pool from "../../database/db.connection.js"
import { cache } from "../../cache.js"

export async function updateProductById(req, res) {
    const { id } = req.params
    const { name, category_id, brand, price, stock, sub_category, discount_percentage, is_featured } = req.body
    if (!name || !category_id || !brand || !price || !stock || !sub_category || !discount_percentage || typeof (is_featured) == Boolean) {
        return res.status(400).json({ message: "Datos inclompletos" })
    }
    try {
        const result = await pool.query("UPDATE products SET name=$1, category_id=$2, brand=$3, price=$4, stock=$5, sub_category=$6, discount_percentage=$8, is_featured=$9 WHERE id=$7 RETURNING *", [name, category_id, brand, price, stock, sub_category, id, discount_percentage, is_featured])
        if (result.rows.length === 0) {
            return res.status(400).json({ message: "No se ha podido actualizar el producto" })
        }
        if (cache.has("products")) {
            cache.del("products")
        }
        const product = result.rows[0]
        return res.status(200).json({ message: `Producto ${product.name} actualizado con exito`, product })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Ha ocurrido un error al actualizar el producto" })

    }
}
