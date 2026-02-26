import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateLocation, HandleDeleteLocation, HandleGetLocation, HandleUpdateLocation } from "../controllers/Location.controller.js"

const router = express.Router()

router.post("/create-location", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateLocation)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetLocation)

router.patch("/update-location/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateLocation)

router.delete("/delete-location/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteLocation)


export default router 