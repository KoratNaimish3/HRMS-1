import express from "express"
import { HandleCreateDepartment, HandleAllDepartments, HandleDepartment, HandleUpdateDepartment, HandleDeleteDepartment } from "../controllers/Department.controller.js"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"

const router = express.Router()

router.post("/create-department", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleCreateDepartment)

router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllDepartments) 

router.get("/:departmentID", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDepartment)

router.patch("/update-department", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleUpdateDepartment)

router.delete("/delete-department", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleDeleteDepartment) 


export default router 