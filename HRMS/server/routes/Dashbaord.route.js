import express from "express"
import { HandleHRDashboard } from "../controllers/Dashboard.controller.js"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"

const router = express.Router()

// Allow all HR roles to access dashboard (e.g. HR-ADMIN, EMPLOYEE)
router.get("/HR-dashboard", VerifyhHRToken, HandleHRDashboard);

export default router