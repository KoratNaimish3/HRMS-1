import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateIdProofType, HandleDeleteIdProofType, HandleGetIdProofType, HandleUpdateIdProofType } from "../controllers/IdProofType.Controller.js"


const router = express.Router()

router.post("/create-idProofType", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateIdProofType)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetIdProofType) 

router.patch("/update-idProofType/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateIdProofType)

router.delete("/delete-idProofType/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteIdProofType) 


export default router 