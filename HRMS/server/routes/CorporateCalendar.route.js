import express from 'express'
import { HandleAllEvents, HandleCreateEvent, HandleDeleteEvent, HandleEvent, HandleUpdateEvent } from '../controllers/CorporateCalendar.controller.js'
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"

const router = express.Router()

router.post("/create-event",  VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateEvent)

router.get("/all",  VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllEvents)

router.get("/:eventID",  VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleEvent)

router.patch("/update-event",  VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateEvent)

router.delete("/delete-event/:eventID",  VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteEvent) 

export default router