import express from "express"
import { verifyAnyRole } from '../middlewares/verifyAnyRole.js'
// import { VerifyEmployeeToken, VerifyhHRToken } from "../middlewares/RoleAuth.middleware.js"
import { HandleCreateLeaveType, HandleDeleteLeaveType, HandleGetLeaveTypes, HandleUpdateLeaveType, HandleGetActiveLeaveTypes } from "../controllers/LeaveType.controller.js"

const router = express.Router()

router.post("/create-leaveType", verifyAnyRole, HandleCreateLeaveType)

router.get("/all", verifyAnyRole, HandleGetLeaveTypes) 

router.get("/active", verifyAnyRole, HandleGetActiveLeaveTypes) 

router.patch("/update-leaveType/:ID", verifyAnyRole, HandleUpdateLeaveType)

router.delete("/delete-leaveType/:ID", verifyAnyRole, HandleDeleteLeaveType) 


export default router 