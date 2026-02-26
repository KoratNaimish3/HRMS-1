import { LeaveType } from "../models/LeaveTypeMaster.model.js";

export const HandleCreateLeaveType = async (req, res) => {
    try {
        const { leaveTypeName, leaveTypeDescription, status } = req.body;

        if (!leaveTypeName || !leaveTypeDescription || !status) {
            return res.status(400).json({
                success: false,
                message: "All filed are required",
            });
        }

        const active = status === "inactive" ? false : true;
        const trimmedName = leaveTypeName.trim().toLowerCase();

        const result = await LeaveType.findOneAndUpdate(
            { leaveTypeName: RegExp(`${trimmedName}$`, "i") }, // find by name

            {
                $set: {
                    leaveTypeName: trimmedName,
                    leaveTypeDescription: leaveTypeDescription || "",
                    active,
                    isDeleted: false,
                    updatedAt: new Date().toISOString(),
                },
                $setOnInsert: {
                    createdAt: new Date().toISOString(),
                },
            },
            { upsert: true, new: true }
        );

        return res.status(201).json({
            success: true,
            message: "Leave Type created successfully",
            data: result,
            type: "CreateLeaveType",
        });
    } catch (error) {
        console.error("Create Leave Type Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleGetLeaveTypes = async (req, res) => { 
    try {

        const {
            page = 1,
            limit = 10,
            search = "",
            sortBy = "createdAt",
            sortOrder = "desc",
        } = req.query


        let filter = { isDeleted: false };

        if (search) {
            filter.$or = [
                { leaveTypeName: { $regex: search, $options: "i" } },
                { leaveTypeDescription: { $regex: search, $options: "i" } },
            ];
        }

        const totalRecords = await LeaveType.countDocuments(filter);
        const totalPages = Math.ceil(totalRecords / limit);


        let safePage = Number(page);
        if (safePage > totalPages) safePage = totalPages;
        if (safePage < 1) safePage = 1;


        const skip = (safePage - 1) * limit;

        const sort = {
            [sortBy]: sortOrder === "asc" ? 1 : -1,
        };

        const states = await LeaveType.find(filter)
            .sort(sort)
            .skip(Number(skip))
            .limit(Number(limit));

        return res.status(200).json({
            success: true,
            data: states,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safePage,
                limit: Number(limit),
            },
            type: "GetLeaveTypes",
        });


    } catch (error) {
        console.error("Get Leave Types Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleGetActiveLeaveTypes = async (req, res) => {
    try {

        const leaveType = await LeaveType.find({ active: true, isDeleted: false });
        
        if (!leaveType) {
            return res.status(404).json({
                success: false,
                message: "Leave Type not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: leaveType,
            type: "GetActiveLeaveType",
        });
    } catch (error) {
        console.error("Get Active Leave Type Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleGetLeaveType = async (req, res) => {
    try {
        const { ID } = req.params;

        const leaveType = await LeaveType.findOne({ _id: ID, isDeleted: false });

        if (!leaveType) {
            return res.status(404).json({
                success: false,
                message: "Leave Type not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: leaveType,
            type: "GetLeaveType",
        });
    } catch (error) {
        console.error("Get Leave Type Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleUpdateLeaveType = async (req, res) => {
    try {
        const { ID } = req.params;
        const { leaveTypeName, leaveTypeDescription, status } = req.body;


        if (!leaveTypeName || !leaveTypeDescription || !status) {
            return res.status(400).json({
                success: false,
                message: "All filed are required",
            });
        }

        const leaveType = await LeaveType.findOne({ _id: ID, isDeleted: false });
        if (!leaveType) {
            return res.status(404).json({
                success: false,
                message: "Leave Type not found",
            });
        }

        if (leaveTypeName) leaveType.leaveTypeName = leaveTypeName.trim();
        if (leaveTypeDescription !== undefined) leaveType.leaveTypeDescription = leaveTypeDescription;
        if (status) leaveType.active = status === "inactive" ? false : true;

        leaveType.updatedAt = new Date().toISOString();
        await leaveType.save();

        return res.status(200).json({
            success: true,
            message: "Leave Type updated successfully",
            data: leaveType,
            type: "UpdateLeaveType",
        });
    } catch (error) {
        console.error("Update Leave Type Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const HandleDeleteLeaveType = async (req, res) => {
    try {
        const { ID } = req.params;

        const leaveType = await LeaveType.findOne({ _id: ID, isDeleted: false });
        if (!leaveType) {
            return res.status(404).json({
                success: false,
                message: "Leave Type not found",
            });
        }

        leaveType.isDeleted = true;
        leaveType.updatedAt = new Date().toISOString();
        await leaveType.save();

        return res.status(200).json({
            success: true,
            message: "Leave Type deleted successfully",
            type: "DeleteLeaveType",
        });
    } catch (error) {
        console.error("Delete Leave Type Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
