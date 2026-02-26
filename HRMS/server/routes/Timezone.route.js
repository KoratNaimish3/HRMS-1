import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateTimezone, HandleDeleteTimezone, HandleGetTimezone, HandleUpdateTimezone } from "../controllers/Timezone.controller.js"

const router = express.Router()

router.post("/create-timezone", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateTimezone)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetTimezone)

router.patch("/update-timezone/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateTimezone)

router.delete("/delete-timezone/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteTimezone)


export default router 