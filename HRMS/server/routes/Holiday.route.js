import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateHoliday, HandleDeleteHoliday, HandleGetHoliday, HandleUpdateHoliday, HandleGetCurrentYearHolidays } from "../controllers/Holiday.controller.js"

const router = express.Router()

router.post("/create-holiday", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateHoliday)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetHoliday) 

router.get("/currentYearHolidays", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetCurrentYearHolidays) 

router.patch("/update-holiday/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateHoliday)

router.delete("/delete-holiday/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteHoliday) 


export default router 