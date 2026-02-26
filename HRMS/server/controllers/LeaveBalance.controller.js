import LeaveBalance from "../models/Leavebalance.model.js";

export const createLeaveBalance = async (req, res) => {
    try {
        const { year, leaveBalances } = req.body;

        if (!year || !Array.isArray(leaveBalances) || leaveBalances.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Year and leave balances are required",
            });
        }

        // Validate each entry
        const isValid = leaveBalances.every(
            (lb) => lb.leaveId && typeof lb.balance === "number"
        );

        if (!isValid) {
            return res.status(400).json({
                success: false,
                message: "Invalid leave balance format",
            });
        }

        const result = await LeaveBalance.findOneAndUpdate(
            { year: Number(year) },
            {
                $set: {
                    year: Number(year),
                    leaveBalances,
                    isDeleted: false,
                    updatedAt: new Date(),
                },
                $setOnInsert: {
                    createdAt: new Date(),
                },
            },
            { upsert: true, new: true }
        );

        res.status(201).json({
            success: true,
            message: "Leave balance created successfully",
            data: result,
            type: "CreateLeaveBalance",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const updateLeaveBalance = async (req, res) => {
    try {
        const { ID } = req.params;
        const { year, leaveBalances } = req.body;

        if (!ID) {
            return res.status(400).json({
                success: false,
                message: "Invalid ID",
            });
        }

        if (!Array.isArray(leaveBalances) || leaveBalances.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Leave balances are required",
            });
        }

        const isValid = leaveBalances.every(
            (lb) => lb.leaveId && typeof lb.balance === "number"
        );

        if (!isValid) {
            return res.status(400).json({
                success: false,
                message: "Invalid leave balance format",
            });
        }

        const updated = await LeaveBalance.findByIdAndUpdate(
            ID,
            {
                $set: {
                    leaveBalances,
                    ...(year && { year: Number(year) }),
                    updatedAt: new Date(),
                }
            },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: "Leave balance not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Leave balance updated successfully",
            data: updated,
            type: "UpdateLeaveBalance",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const GetLeaveBalanceByLimit = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            search = "",
            sortBy = "createdAt",
            sortOrder = "desc",
        } = req.query;

        let filter = { isDeleted: false };

        // 🔍 Search by year
        if (isNaN(search)) {
            filter.year = Number(search);
        }

        const totalRecords = await LeaveBalance.countDocuments(filter);
        const totalPages = Math.ceil(totalRecords / limit) || 1;

        let safePage = Number(page);
        if (safePage > totalPages) safePage = totalPages;
        if (safePage < 1) safePage = 1;

        const skip = (safePage - 1) * Number(limit);

        const sort = {
            [sortBy]: sortOrder === "asc" ? 1 : -1,
        };

        const leaveBalance = await LeaveBalance.find(filter)
            .populate("leaveBalances.leaveId", "leaveTypeName")
            .sort(sort)
            .skip(skip)
            .limit(Number(limit))
            .lean(); // ✅ faster        
        
        return res.status(200).json({
            success: true,
            data: leaveBalance,
            pagination: {
                totalRecords,
                totalPages,
                currentPage: safePage,
                limit: Number(limit),
            },
            type: "GetLeaveBalance",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const deleteLeaveBalance = async (req, res) => {
    try {
        const { ID } = req.params;

        const deleted = await LeaveBalance.findOneAndUpdate(
            { _id: ID, isDeleted: false },
            {
                $set: {
                    isDeleted: true,
                    updatedAt: new Date(),
                }
            },
            { new: true }
        );

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Leave balance not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Leave balance deleted successfully",
            type: "DeleteLeaveBalance",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};