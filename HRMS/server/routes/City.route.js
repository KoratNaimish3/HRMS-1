import express from "express"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateCity, HandleDeleteCity, HandleGetCity, HandleGetCityByState, HandleUpdateCity } from "../controllers/City.Controller.js"


const router = express.Router()

router.post("/create-city", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateCity)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetCity) 

router.get("/getcity-by-state", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleGetCityByState) 

router.patch("/update-city/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateCity)

router.delete("/delete-city/:ID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteCity) 


export default router 