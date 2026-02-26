import express from 'express'
import { createLeaveBalance, deleteLeaveBalance, GetLeaveBalanceByLimit, updateLeaveBalance } from '../controllers/LeaveBalance.controller.js'

const router = express.Router()

router.post('/add' , createLeaveBalance)
router.get('/all' , GetLeaveBalanceByLimit)
router.patch('/update/:ID' , updateLeaveBalance)
router.delete('/delete/:ID' , deleteLeaveBalance)

export default router