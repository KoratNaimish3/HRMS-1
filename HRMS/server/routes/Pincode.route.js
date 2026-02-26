import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreatePincode, HandleDeletePincode, HandleGetPincode, HandleGetPincodebycity, HandleUpdatePincode } from "../controllers/Pincode.controller.js"

const router = express.Router()

router.post("/create-pincode", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreatePincode)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetPincode)

router.get("/getpinocde-by-city", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetPincodebycity)

router.patch("/update-pincode/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdatePincode)

router.delete("/delete-pincode/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeletePincode)


export default router 