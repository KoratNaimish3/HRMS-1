import express from 'express'
import { HandleCreateSalary, HandleAllSalary, HandleSalary, HandleUpdateSalary, HandleDeleteSalary } from '../controllers/Salary.controller.js'
import { VerifyhHRToken } from '../middlewares/Auth.middleware.js'
import { RoleAuthorization } from '../middlewares/RoleAuth.middleware.js'
const router = express.Router()

router.post("/create-salary", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateSalary)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllSalary)

router.get("/:salaryID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleSalary)

router.patch("/update-salary", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateSalary)

router.delete("/delete-salary/:salaryID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteSalary)

export default router