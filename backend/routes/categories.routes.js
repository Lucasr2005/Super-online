import express from "express"
import { getCategories } from "../controllers/categories/getCategories.js"
import { cachePublic } from "../middleware/cachePublic.js"
import { getCategoryImg } from "../controllers/categories/getCategoryImg.js"

const router = express.Router()

router.get("/categories", cachePublic, getCategories)
router.get("/categories/:id/img", cachePublic, getCategoryImg)


export default router