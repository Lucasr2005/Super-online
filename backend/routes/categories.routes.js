import express from "express"
import { getCategories } from "../controllers/categories/getCategories.js"
import { cachePublic } from "../middleware/cachePublic.js"

const router = express.Router()

router.get("/categories", cachePublic, getCategories)


export default router