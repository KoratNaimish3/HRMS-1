import { Employee } from "../models/Employee.model.js";
import PermissionComponentModel from "../models/PermissionComponent.model.js";

export const GetPermissionComponents = async (req, res) => {
    try {
        const data = await PermissionComponentModel.find({
            isDeleted: false,
            active: true,
        }).sort({ groupName: 1 });

        return res.status(200).json({
            success: true,
            data: data,
            type: "getPermissions",
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message });
    }
};

export const GivePermission = async (req, res) => {
    try {
        const { EMPID } = req.params

        const emp = await Employee.findByIdAndUpdate(EMPID, { permission: req.body })
        console.log(emp)

        return res.status(200).json({
            success: true,
            type: "GivePermission",
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message });
    }
}

export const GetEMPPermission = async (req, res) => {
    try {
        const { EMPID } = req.params

        const emp = await Employee.findById(EMPID)
        console.log(emp)

        return res.status(200).json({
            success: true,
            EmpPermission: emp.permission,
            type: "GetEmpPermission",
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message });
    }
}