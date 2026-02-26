import express from 'express'
import {
  HandleHRSignup,
  HandleHRVerifyEmail,
  HandleHRResetverifyEmail,
  HandleHRLogin,
  HandleHRCheck,
  HandleHRLogout,
  HandleHRForgotPassword,
  HandleHRResetPassword,
  HandleHRcheckVerifyEmail,
} from '../controllers/HRAuth.controller.js'
import { VerifyhHRToken } from '../middlewares/Auth.middleware.js'
import { RoleAuthorization } from '../middlewares/RoleAuth.middleware.js'

const router = express.Router()

router.post("/signup", HandleHRSignup)

router.post("/verify-email", VerifyhHRToken, RoleAuthorization("HR-ADMIN", "EMPLOYEE"), HandleHRVerifyEmail)

router.post("/resend-verify-email", VerifyhHRToken, RoleAuthorization("HR-ADMIN", "EMPLOYEE"), HandleHRResetverifyEmail)

router.post("/login", HandleHRLogin)

// Allow all authenticated HR roles to pass check-login and check-verify-email
router.get("/check-login", VerifyhHRToken, RoleAuthorization("HR-ADMIN", "EMPLOYEE"), HandleHRCheck)

router.get("/check-verify-email", VerifyhHRToken, RoleAuthorization("HR-ADMIN", "EMPLOYEE"), HandleHRcheckVerifyEmail)

router.post("/logout", HandleHRLogout)

router.post("/forgot-password", HandleHRForgotPassword)

router.post("/reset-password/:token", HandleHRResetPassword)

export default router