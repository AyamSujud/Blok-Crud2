import express from "express"

import { getALLuser } from "../controllers/userController.js"
import { createUser } from "../controllers/userController.js"

const router = express.Router()


router.get("/", getALLuser)
router.post("/", createUser)

export default router