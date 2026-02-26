import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateJobType, HandleDeleteJobType, HandleGetJobType, HandleUpdateJobType } from "../controllers/JobType.controller.js"


const router = express.Router()

router.post("/create-jobType", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateJobType)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetJobType) 

router.patch("/update-jobType/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateJobType)

router.delete("/delete-jobType/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteJobType) 


export default router 