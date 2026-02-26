import express from "express"
import { handleAddExperience, handleDeleteExperience, handleGetExperienceByEmployee, handleUpdateExperience } from "../controllers/EMPExperience.controller.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"

const router = express.Router()

router.post("/add-exp" , VerifyhHRToken , RoleAuthorization("HR-ADMIN") , handleAddExperience)
router.get("/get-all/:employeeId" , VerifyhHRToken , RoleAuthorization("HR-ADMIN") , handleGetExperienceByEmployee)
router.patch("/update-experience/:expID" , VerifyhHRToken , RoleAuthorization("HR-ADMIN") , handleUpdateExperience)
router.delete("/delete-experience/:expID" , VerifyhHRToken , RoleAuthorization("HR-ADMIN") , handleDeleteExperience)

export default router