import express from "express"
import { HandleCreateNotice, HandleAllNotice, HandleNotice, HandleUpdateNotice, HandleDeleteNotice } from "../controllers/Notice.controller.js"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"

const router = express.Router()


router.post("/create-notice", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateNotice)

router.get("/all/", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllNotice)

router.get("/:noticeID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleNotice)

router.patch("/update-notice", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateNotice)

router.delete("/delete-notice/:noticeID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteNotice) 


export default router