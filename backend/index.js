import express from "express"
import { configDotenv } from "dotenv"
import cors from "cors"
import productsRouter from "./routes/products.routes.js"
import usersRouter from "./routes/users.routes.js"
import ordersRouter from "./routes/orders.routes.js"
import cookieParser from "cookie-parser"
import categoriesRouter from "./routes/categories.routes.js"

configDotenv({ quiet: true })
const app = express()

const allowedOrigins = process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(",").map((url) => url.trim())
    : [];

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
}));

app.use(express.json({
    verify: (req, res, buf) => {
        req.rawBody = buf.toString();
    }
}))
app.use(cookieParser())

app.use("/api", productsRouter)
app.use("/api", usersRouter)
app.use("/api", ordersRouter)
app.use("/api", categoriesRouter)

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log("Server running on port", PORT)
})

export default app
