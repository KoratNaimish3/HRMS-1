import express from 'express'
import { GetEmployeeLeaveSummary, HandleAllLeaves, handleBackupUser, 
    HandleCreateLeave, HandleDeleteLeave, HandleLeave, HandleStatusChange, 
    HandleUpdateLeaveByEmployee, HandleUpdateLeavebyHR, HandleMyLeaves, 
    HandleChildLeaves, handleGetAllChildUsers, handleReRequestLeave, GetLeaveHistoryByType } from '../controllers/Leave.controller.js'

import { leaveUpload } from '../middlewares/multer.js'
import { verifyAnyRole } from '../middlewares/verifyAnyRole.js'

const router = express.Router()

router.post("/create-leave", verifyAnyRole, leaveUpload.single('attachment'), HandleCreateLeave)

router.post("/reRequest-leave", verifyAnyRole, leaveUpload.single('attachment'), handleReRequestLeave)

router.get("/all", verifyAnyRole, HandleAllLeaves)

router.get("/my-leave/:employeeId", verifyAnyRole, HandleMyLeaves)

router.get("/leave-history", verifyAnyRole, GetLeaveHistoryByType)

router.get("/child-leave", verifyAnyRole, HandleChildLeaves)

router.get("/used-leave/:employeeId", verifyAnyRole, GetEmployeeLeaveSummary)

router.post("/status-update", verifyAnyRole, HandleStatusChange)

router.get("/backup-user", verifyAnyRole, handleBackupUser)

router.get("/all-child-users", verifyAnyRole, handleGetAllChildUsers)

router.get("/:leaveID", verifyAnyRole, HandleLeave)

router.patch("/employee-update-leave", verifyAnyRole, HandleUpdateLeaveByEmployee)

router.patch("/HR-update-leave", verifyAnyRole, HandleUpdateLeavebyHR)

router.delete("/delete-leave/:leaveID", verifyAnyRole, HandleDeleteLeave)

export default router