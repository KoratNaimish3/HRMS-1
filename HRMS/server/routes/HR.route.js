import express from 'express'
import { HandleAllHR, HandleDeleteHR, HandleHR, HandleUpdateHR } from '../controllers/HR.controller.js'
import { VerifyhHRToken } from '../middlewares/Auth.middleware.js'
import { RoleAuthorization } from '../middlewares/RoleAuth.middleware.js'

const router = express.Router()


router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllHR)

router.get("/:HRID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleHR)

router.patch("/update-HR", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateHR)

router.delete("/delete-HR/:HRID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteHR) 


export default router