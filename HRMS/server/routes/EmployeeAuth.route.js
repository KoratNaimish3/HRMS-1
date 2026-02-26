import express from 'express'
import { HandleEmplyoeeSignup, HandleEmplyoeeVerifyEmail, HandleEmplyoeeLogout, HandleEmplyoeeLogin, HandleEmplyoeeForgotPassword, HandleEmplyoeeSetPassword, HandleResetEmplyoeeVerifyEmail, HandleEmployeeCheck, HandleEmployeeCheckVerifyEmail } from '../controllers/EmplyoeeAuth.controller.js'
import { VerifyEmployeeToken } from '../middlewares/Auth.middleware.js'
import { VerifyhHRToken } from '../middlewares/Auth.middleware.js'
import { RoleAuthorization } from '../middlewares/RoleAuth.middleware.js'
import { empUpload } from '../middlewares/multer.js'

const router = express.Router()

router.post("/signup", VerifyhHRToken, RoleAuthorization("HR-ADMIN"),empUpload.any(), HandleEmplyoeeSignup)

router.post("/verify-email", VerifyEmployeeToken, HandleEmplyoeeVerifyEmail)

router.post("/resend-verify-email", VerifyEmployeeToken, HandleResetEmplyoeeVerifyEmail)

router.post("/login", HandleEmplyoeeLogin)

router.get("/check-login", VerifyEmployeeToken, HandleEmployeeCheck)

router.post("/logout", HandleEmplyoeeLogout)

router.post("/forgot-password", HandleEmplyoeeForgotPassword)

router.post("/reset-password/:token", HandleEmplyoeeSetPassword)

router.get("/check-verify-email", VerifyEmployeeToken, HandleEmployeeCheckVerifyEmail) 


export default router