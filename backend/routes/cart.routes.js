import express from "express"
const router = express.Router()

router.post("/cart", createCart)
router.get("/cart", getCart)
router.put("/cart/:id", updateCartById)
router.delete("/cart/:id", deleteCartById)


export default router