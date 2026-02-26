import express from "express"
import { HandleCreateApplicant, HandleAllApplicants, HandleApplicant, HandleUpdateApplicant, HandleDeleteApplicant } from "../controllers/Applicant.controller.js"
import { VerifyhHRToken } from '../middlewares/Auth.middleware.js'
import { RoleAuthorization } from '../middlewares/RoleAuth.middleware.js'


const router = express.Router()

router.post("/create-applicant", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateApplicant)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllApplicants)

router.get("/:applicantID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleApplicant)

router.patch("/update-applicant", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateApplicant)

router.delete("/delete-applicant/:applicantID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteApplicant)

export default router