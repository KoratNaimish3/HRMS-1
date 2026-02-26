import { GetEMPPermission, GetPermissionComponents, GivePermission } from "../controllers/PermissionComponent.controller.js";
import express from "express"


const router = express.Router();

router.get("/list", GetPermissionComponents);
router.post("/give-permission/:EMPID", GivePermission);
router.get("/get-permission/:EMPID", GetEMPPermission);

export default router;
