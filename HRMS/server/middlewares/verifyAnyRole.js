import { VerifyEmployeeToken, VerifyhHRToken } from "./Auth.middleware.js"

export const verifyAnyRole = (req, res, next) => {

  // First check Employee token
  // const emToken = req.cookies.EMtoken
  const hrToken = req.cookies.HRtoken

  // if (emToken) return VerifyEmployeeToken(req, res, next)
  if (hrToken) return VerifyhHRToken(req, res, next)

  return res.status(401).json({ success: false, message: "Unauthorized access" })
}