import express from 'express'
import { HandleCreateRecruitment, HandleAllRecruitments, HandleRecruitment, HandleUpdateRecruitment, HandleDeleteRecruitment } from '../controllers/Recruitment.controller.js'
import { VerifyhHRToken } from '../middlewares/Auth.middleware.js'
import { RoleAuthorization } from '../middlewares/RoleAuth.middleware.js'

const router = express.Router()

router.post("/create-recruitment", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateRecruitment)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllRecruitments)

router.get("/:recruitmentID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleRecruitment)

router.patch("/update-recruitment", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateRecruitment)

router.delete("/delete-recruitment/:recruitmentID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteRecruitment)

export default router