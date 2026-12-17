import express from "express"
import { getCart } from "../controllers/cart/getCart.js"
import { addItemToCart } from "../controllers/cart/addItemToCart.js"
import { updateCartItemQuantity } from "../controllers/cart/updateCartItemQuantity.js"
import { removeItemFromCart } from "../controllers/cart/removeItemFromCart.js"
import { clearCart } from "../controllers/cart/clearCart.js"
import { createCart } from "../controllers/cart/createCart.js"
import { cartCookieMiddleware } from "../middleware/cartCookie.js"
const router = express.Router()

// Middleware para obtener/crear carrito y gestionar cookie cart_id
router.use("/cart", cartCookieMiddleware)

router.post("/cart", createCart)
router.get("/cart", getCart)
router.post("/cart/items", addItemToCart)
router.put("/cart/items/:productId", updateCartItemQuantity)
router.delete("/cart/items/:productId", removeItemFromCart)
router.delete("/cart/items", clearCart)


export default router