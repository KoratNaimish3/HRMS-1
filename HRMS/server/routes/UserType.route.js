import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateUserType, HandleDeleteUserType, HandleGetUserType, HandleUpdateUserType } from "../controllers/UserType.controller.js"

const router = express.Router()

router.post("/create-userType", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateUserType)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetUserType)

router.patch("/update-userType/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateUserType)

router.delete("/delete-userType/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteUserType)


export default router 