import express from "express"
import { createMPOrder } from "../controllers/orders/mercadoPago/createMPOrder.js"
import { processMPPayment } from "../controllers/orders/mercadoPago/processMPPayment.js"
import { createOrder } from "../controllers/orders/createOrderInDB.js"
import { getShippingPrice } from "../controllers/orders/ShippingPrice.js"
import { receiveWebhook } from "../controllers/orders/mercadoPago/notificationWebHook.js"
import { getOrdersByUserId } from "../controllers/orders/getOrdersByUserId.js"
import { getOrderProductsByOrderId } from "../controllers/orders/getOrderProductsByOrderId.js"
import { getOrder } from "../controllers/orders/getOrder.js"

const router = express.Router()

router.get("/ordersByUserId", getOrdersByUserId)

router.get("/ordersById/:orderId", getOrderProductsByOrderId)

router.get("/orderById/:orderId", getOrder)

router.post("/createOrder", createOrder)

router.post("/shippingPrice", getShippingPrice)

router.post("/mercadoPago", createMPOrder)

router.post("/mercadoPago/payment", processMPPayment)

router.post("/mercadoPago/checkout", receiveWebhook);

export default router
