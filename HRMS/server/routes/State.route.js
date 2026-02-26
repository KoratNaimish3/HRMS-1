import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateState, HandleDeleteState, HandleGetStateByCountry, HandleGetState, HandleUpdateState } from "../controllers/State.controller.js"

const router = express.Router()

router.post("/create-state", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateState)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetState)

router.get("/get-by-country", VerifyhHRToken, RoleAuthorization("EMPLOYEE", "HR-ADMIN"), HandleGetStateByCountry)

router.patch("/update-state/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateState)

router.delete("/delete-state/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteState)


export default router 