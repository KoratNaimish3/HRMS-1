import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateCountry, HandleDeleteCountry, HandleGetCountries, HandleGetCountryByLimit, HandleUpdateCountry } from "../controllers/Country.controller.js"


const router = express.Router()

router.post("/create-country", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateCountry)

router.get("/get-by-limit", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetCountryByLimit) 

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetCountries) 

router.patch("/update-country/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateCountry)

router.delete("/delete-country/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteCountry) 


export default router 