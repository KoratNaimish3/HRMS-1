import express from "express"
import { HandleAllEmployees, HandleEmployeeUpdate, HandleEmployeeDelete, HandleEmployeeByHR, HandleEmployeeByEmployee, HandleAllEmployeesIDS } from "../controllers/Employee.controller.js"
import { VerifyhHRToken } from "../middlewares/Auth.middleware.js"
import { RoleAuthorization } from "../middlewares/RoleAuth.middleware.js"
import { VerifyEmployeeToken } from "../middlewares/Auth.middleware.js"
import { empUpload } from "../middlewares/multer.js"

const router = express.Router()


router.get("/all", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllEmployees)

router.get("/all-employees-ids", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleAllEmployeesIDS)

router.patch("/update-employee/:ID", VerifyhHRToken,empUpload.any() , HandleEmployeeUpdate)

router.delete("/delete-employee/:employeeId", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleEmployeeDelete)

router.get("/by-HR/:employeeId", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleEmployeeByHR)

router.get("/by-employee", VerifyhHRToken, RoleAuthorization("HR-ADMIN"), HandleEmployeeByEmployee)



export default router