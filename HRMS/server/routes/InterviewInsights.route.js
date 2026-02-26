import express from 'express'
import { HandleAllInterviews, HandleCreateInterview, HandleInterview, HandleUpdateInterview, HandleDeleteInterview } from '../controllers/InterviewInsights.controller.js'
import { VerifyhHRToken } from '../middlewares/Auth.middleware.js'
import { RoleAuthorization } from '../middlewares/RoleAuth.middleware.js'



const router = express.Router()

router.post("/create-interview", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateInterview)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllInterviews)

router.get("/:interviewID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleInterview)

router.patch("/update-interview", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateInterview)

router.delete("/delete-interview/:interviewID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteInterview)


export default router