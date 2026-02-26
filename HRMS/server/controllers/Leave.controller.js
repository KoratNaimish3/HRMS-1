import { Employee } from "../models/Employee.model.js"
import { Leave } from "../models/Leave.model.js"
import LeaveBalance from "../models/Leavebalance.model.js";

export const HandleCreateLeave = async (req, res) => {
    try {
        const {
            title,
            leaveType,
            startdate,
            enddate,
            backupUser,
            details,
            consentWith,
        } = req.body;

        const employeeId = req.HRid;       // logged-in employee
        const organizationID = req.ORGID;

        const start = new Date(startdate);
        const end = new Date(enddate);

        // ✅ Date validation
        if (start > end) {
            return res.status(400).json({
                success: false,
                message: "Start date cannot be after end date"
            });
        }

        // ✅ Get employee
        const employee = await Employee.findById(employeeId);

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        // ✅ Ensure reporting manager assigned
        if (!employee.manager) {
            return res.status(400).json({
                success: false,
                message: "Reporting manager not assigned"
            });
        }

        // ✅ Get single HR / ADMIN of organization
        const hrUser = await Employee.findOne({
            organizationID,
            role: { $in: ["HR", "HR-ADMIN", "ADMIN"] }
        });

        if (!hrUser) {
            return res.status(400).json({
                success: false,
                message: "HR not configured for this organization"
            });
        }

        // ✅ Overlapping Leave Check (Proper Range Check)
        const overlappingLeave = await Leave.findOne({
            employee: employeeId,
            organizationID,
            status: { $ne: "declined" },
            $or: [
                {
                    startdate: { $lte: end },
                    enddate: { $gte: start }
                }
            ]
        });

        if (overlappingLeave) {
            return res.status(400).json({
                success: false,
                message: "Leave already exists in selected date range"
            });
        }

        // ✅ Create Leave
        const leave = await Leave.create({
            employee: employeeId,
            reportingManager: employee.manager,
            assignedHR: hrUser._id,

            subjectTitle: title,
            leaveType,
            startdate: start,
            enddate: end,
            details,
            backupUser,
            consentWith,
            attachment: req.file?.filename || null,

            organizationID,
            status: "pending",

            history: [
                {
                    role: "employee",
                    by: employeeId,
                    status: "requested",
                    remark: "Leave requested"
                }
            ]
        });

        return res.status(201).json({
            success: true,
            message: "Leave request submitted to Manager",
            data: leave,
            type: "LeaveCreate"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};


export const handleBackupUser = async (req, res) => {
    try {
        const userId = req.HRid;        // logged-in user
        const organizationID = req.ORGID;

        if (!req.Role) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        // 🔥 Get current employee
        const currentEmployee = await Employee.findById(userId);

        if (!currentEmployee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        // 🔥 Must have reporting manager
        if (!currentEmployee.manager) {
            return res.status(400).json({
                success: false,
                message: "Reporting manager not assigned"
            });
        }

        // 🔥 Fetch same-parent employees (siblings)
        const users = await Employee.find({
            organizationID,
            manager: currentEmployee.manager,
            _id: { $ne: userId }
        })
            .select("_id firstname lastname email")
            .sort({ firstname: 1 });

        return res.status(200).json({
            success: true,
            data: users,
            type: "backupUser"
        });

    } catch (error) {
        console.error("Error fetching backup users:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const handleReRequestLeave = async (req, res) => {
    try {

        const { leaveId, title, startdate, enddate, backupUser, consentWith, details } = req.body;
        const userId = req.HRid;

        const leave = await Leave.findById(leaveId);

        if (!leave) {
            return res.status(404).json({
                success: false,
                message: "Leave not found"
            });
        }

        // Only owner can re-request
        if (leave.employee.toString() !== userId) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        // Must be declined
        if (leave.status !== "declined") {
            return res.status(400).json({
                success: false,
                message: "Only declined leave can be re-requested"
            });
        }

        // Allow only one re-request
        if (leave.reRequestCount >= 1) {
            return res.status(400).json({
                success: false,
                message: "Re-request already used"
            });
        }

        /* ============================ */
        /* UPDATE FIELDS (Except Type) */
        /* ============================ */

        leave.startdate = startdate;
        leave.enddate = enddate;
        leave.details = details;
        leave.subjectTitle = title;
        leave.backupUser = backupUser;
        leave.consentWith = consentWith;
        leave.attachment = req.file?.filename || null,
            /* ============================ */
            /* RESET STATUS                */
            /* ============================ */

            leave.status = "pending";
        leave.reRequestCount += 1;

        /* ============================ */
        /* RESET HISTORY               */
        /* ============================ */

        leave.history = [
            {
                role: "employee",
                by: userId,
                status: "re-requested",
                remark: "Re-requested after decline",
                at: new Date()
            }
        ];

        await leave.save();

        return res.status(200).json({
            success: true,
            message: "Leave re-requested successfully"
        });

    } catch (error) {

        console.log('error === ', error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const handleGetAllChildUsers = async (req, res) => {
    try {
        const userId = req.HRid;
        const organizationID = req.ORGID;
        const role = req.Role;

        if (!role) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        /* ================================================= */
        /* 🏢 HR / ADMIN → Load All Organization Users      */
        /* ================================================= */

        if (["HR", "HR-ADMIN", "ADMIN"].includes(role)) {

            const users = await Employee.find({
                organizationID,
                _id: { $ne: userId }   // optional: exclude self
            })
                .select("_id firstname lastname email manager role")
                .sort({ firstname: 1 });

            return res.status(200).json({
                success: true,
                data: users,
                type: "childUsers"
            });
        }

        /* ================================================= */
        /* 👨‍💼 MANAGER → Load Recursive Children Only      */
        /* ================================================= */

        const getChildrenRecursively = async (parentId) => {
            const children = await Employee.find({
                organizationID,
                manager: parentId
            }).select("_id firstname lastname email manager role");

            let allChildren = [...children];

            for (let child of children) {
                const subChildren = await getChildrenRecursively(child._id);
                allChildren = [...allChildren, ...subChildren];
            }

            return allChildren;
        };

        const users = await getChildrenRecursively(userId);

        return res.status(200).json({
            success: true,
            data: users,
            type: "childUsers"
        });

    } catch (error) {
        console.error("Error fetching child users:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const HandleAllLeaves = async (req, res) => {
    try {

        const { leaveStatus, startDate, lastDate } = req.query;

        let query = {};

        if (leaveStatus && leaveStatus !== "all") {
            query.status = leaveStatus;
        }

        if (startDate || lastDate) {
            query.$and = [];

            if (startDate) {
                query.$and.push({ enddate: { $gte: new Date(startDate) } });
            }

            if (lastDate) {
                query.$and.push({ startdate: { $lte: new Date(lastDate) } });
            }
        }

        const leaves = await Leave.find(query).populate("backupUser", "firstname lastname").populate("leaveType").populate("employee", "firstname lastname").sort({ startdate: -1 });

        return res.status(200).json({
            success: true,
            message: "All leave records retrieved successfully",
            data: leaves,
            type: "GetAllLeave"
        })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ success: false, message: "Internal server error" })
    }
}

export const HandleMyLeaves = async (req, res) => {
    try {

        const { employeeId } = req.params;
        const { leaveStatus, startDate, lastDate } = req.query;

        let query = {
            employee: employeeId,
            organizationID: req.ORGID
        };

        // ✅ Status Filter
        if (leaveStatus && leaveStatus !== "all") {
            query.status = leaveStatus;
        }

        // ✅ Date Filter
        if (startDate || lastDate) {
            query.$and = [];

            if (startDate) {
                query.$and.push({
                    enddate: { $gte: new Date(startDate) }
                });
            }

            if (lastDate) {
                query.$and.push({
                    startdate: { $lte: new Date(lastDate) }
                });
            }
        }

        const leaves = await Leave.find(query)
            .populate("employee", "firstname lastname")
            .populate("reportingManager", "firstname lastname email")
            .populate("assignedHR", "firstname lastname email")
            .populate("backupUser", "firstname lastname")
            .populate("leaveType")
            .sort({ startdate: -1 });

        return res.status(200).json({
            success: true,
            message: "My leave records retrieved successfully",
            data: leaves,
            type: "GetMyLeave"
        });

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const HandleChildLeaves = async (req, res) => {
    try {

        const currentUserId = req.HRid;
        const organizationID = req.ORGID;

        const {
            leaveStatus,
            employeeId,     // 🔥 selected user from dropdown
            startDate,
            lastDate
        } = req.query;

        const currentUser = await Employee.findById(currentUserId);

        if (!currentUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        /* ================================================= */
        /* 🔎 BASE QUERY (Dynamic Filter)                   */
        /* ================================================= */

        let baseQuery = { organizationID };

        // Date filter
        if (startDate && lastDate) {
            baseQuery.startdate = {
                $gte: new Date(startDate),
                $lte: new Date(lastDate)
            };
        }

        /* ================================================= */
        /* 👨‍💼 MANAGER / EMPLOYEE VIEW                     */
        /* ================================================= */

        if (["MANAGER", "EMPLOYEE"].includes(currentUser.role)) {

            // Get all direct children
            const childEmployees = await Employee.find({
                manager: currentUserId,
                organizationID
            }).select("_id");

            const childIds = childEmployees.map(emp => emp._id.toString());

            // 🔥 If specific employee selected → validate it's child
            if (employeeId) {
                if (!childIds.includes(employeeId)) {
                    return res.status(403).json({
                        success: false,
                        message: "Unauthorized access to this employee"
                    });
                }
                baseQuery.employee = employeeId;
            } else {
                baseQuery.employee = { $in: childIds };
            }

            const allLeaves = await Leave.find(baseQuery)
                .populate("employee", "firstname lastname")
                .populate("reportingManager", "firstname lastname email")
                .populate("assignedHR", "firstname lastname email")
                .populate("backupUser", "firstname lastname")
                .populate("leaveType")
                .sort({ startdate: -1 });

            const leaves = allLeaves.filter(leave => {

                const managerAction = leave.history.find(
                    h => h.role === "manager"
                );

                if (leaveStatus === "pending") {
                    return !managerAction;
                }

                if (leaveStatus === "approved") {
                    return (
                        (managerAction && managerAction.status === "approved") ||
                        leave.status === "approved"
                    );
                }

                if (leaveStatus === "declined") {
                    return (
                        (managerAction && managerAction.status === "declined") ||
                        leave.status === "declined"
                    );
                }

                return true;
            });

            return res.status(200).json({
                success: true,
                message: "Child leave records retrieved successfully",
                data: leaves,
                type: "GetChildLeave"
            });
        }

        /* ================================================= */
        /* 🏢 HR / ADMIN VIEW                               */
        /* ================================================= */

        else if (["HR", "HR-ADMIN", "ADMIN"].includes(currentUser.role)) {

            if (employeeId) {
                baseQuery.employee = employeeId;
            }

            const allLeaves = await Leave.find(baseQuery)
                .populate("employee", "firstname lastname")
                .populate("reportingManager", "firstname lastname email")
                .populate("assignedHR", "firstname lastname email")
                .populate("backupUser", "firstname lastname")
                .populate("leaveType")
                .sort({ startdate: -1 });

            const leaves = allLeaves.filter(leave => {

                const managerApproved = leave.history.find(
                    h => h.role === "manager" && h.status === "approved"
                );

                const hrAction = leave.history.find(
                    h => h.role === "hr"
                );

                if (leaveStatus === "pending") {
                    return managerApproved && !hrAction;
                }

                if (leaveStatus === "approved") {
                    return leave.status === "approved";
                }

                if (leaveStatus === "declined") {
                    return leave.status === "declined";
                }

                return true;
            });

            return res.status(200).json({
                success: true,
                message: "Child leave records retrieved successfully",
                data: leaves,
                type: "GetChildLeave"
            });
        }

        else {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const GetLeaveHistoryByType = async (req, res) => {
    try {
        const { employeeId, leaveType } = req.query;

        if (!employeeId || !leaveType) {
            return res.status(400).json({
                success: false,
                message: "employeeId and leaveType are required",
            });
        }

        const leaves = await Leave.find({
            employee: employeeId,
            leaveType: leaveType,
        })
            .populate("employee", "firstname lastname")
            .populate("reportingManager", "firstname lastname") // ✅ FIXED
            .populate("assignedHR", "firstname lastname")       // ✅ FIXED
            .sort({ createdAt: -1 });

        const formatted = leaves.map((item) => ({
            title: item.subjectTitle, // 🔥 also fix field name
            createdAt: item.createdAt,
            startDate: item.startdate,
            endDate: item.enddate,
            status: item.status,

            approverManager: item.reportingManager
                ? `${item.reportingManager.firstname} ${item.reportingManager.lastname}`
                : "-",

            approverHR: item.assignedHR
                ? `${item.assignedHR.firstname} ${item.assignedHR.lastname}`
                : "-",
        }));

        return res.status(200).json({
            success: true,
            message: "Leave history retrieved successfully",
            data: formatted,
            type: "GetLeaveHistory",
        });

    } catch (error) {
        console.error("Leave History Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const HandleStatusChange = async (req, res) => {
    try {

        const { leaveId, action, remark } = req.body;
        const userId = req.HRid;
        const organizationID = req.ORGID;

        if (!leaveId || !action) {
            return res.status(400).json({
                success: false,
                message: "Leave ID and action are required"
            });
        }

        if (!["approved", "declined"].includes(action)) {
            return res.status(400).json({
                success: false,
                message: "Invalid action"
            });
        }

        const leave = await Leave.findOne({
            _id: leaveId,
            organizationID
        });

        if (!leave) {
            return res.status(404).json({
                success: false,
                message: "Leave not found"
            });
        }

        const currentUser = await Employee.findById(userId);

        if (!currentUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        /* ---------------------------------- */
        /* 👨‍💼 MANAGER ACTION               */
        /* ---------------------------------- */
        if (currentUser.role === "MANAGER" || currentUser.role === "EMPLOYEE") {

            if (leave.reportingManager.toString() !== userId.toString()) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to act on this leave"
                });
            }

            // Check manager already acted
            const managerAction = leave.history.find(
                h => h.role === "manager"
            );

            if (managerAction) {
                return res.status(400).json({
                    success: false,
                    message: "Manager already acted on this leave"
                });
            }

            // If manager declines → final decline
            if (action === "declined") {
                leave.status = "declined";
            }

            leave.history.push({
                role: "manager",
                by: userId,
                status: action,
                remark: remark || ""
            });

            await leave.save();

            return res.status(200).json({
                success: true,
                message: `Leave ${action} by Manager`
            });
        }

        /* ---------------------------------- */
        /* 🏢 HR ACTION                      */
        /* ---------------------------------- */
        if (["HR", "HR-ADMIN", "ADMIN"].includes(currentUser.role)) {

            if (leave.assignedHR.toString() !== userId.toString()) {
                return res.status(403).json({
                    success: false,
                    message: "You are not authorized to act on this leave"
                });
            }

            const managerApproved = leave.history.find(
                h => h.role === "manager" && h.status === "approved"
            );

            if (!managerApproved) {
                return res.status(400).json({
                    success: false,
                    message: "Manager approval pending"
                });
            }

            const hrAction = leave.history.find(
                h => h.role === "hr"
            );

            if (hrAction) {
                return res.status(400).json({
                    success: false,
                    message: "HR already acted on this leave"
                });
            }

            if (action === "approved") {
                leave.status = "approved";
            } else {
                leave.status = "declined";
            }

            leave.history.push({
                role: "hr",
                by: userId,
                status: action,
                remark: remark || ""
            });

            await leave.save();

            return res.status(200).json({
                success: true,
                message: `Leave ${action} by HR`
            });
        }

        /* ---------------------------------- */
        /* ❌ NOT AUTHORIZED                  */
        /* ---------------------------------- */

        return res.status(403).json({
            success: false,
            message: "Access denied"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const HandleLeave = async (req, res) => {
    try {
        const { leaveID } = req.params
        const leave = await Leave.findOne({ _id: leaveID, organizationID: req.ORGID }).populate("employee approvedby", "firstname lastname department")

        if (!leave) {
            return res.status(404).json({ success: false, message: "Leave record not found" })
        }

        return res.status(200).json({ success: true, message: "Leave record retrieved successfully", data: leave })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal server error" })
    }
}

export const HandleUpdateLeaveByEmployee = async (req, res) => {
    try {
        const { leaveID, startdate, enddate, title, reason } = req.body

        if (!leaveID || !startdate || !enddate || !title || !reason) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }

        const leave = await Leave.findOne({ _id: leaveID, organizationID: req.ORGID })

        if (!leave) {
            return res.status(404).json({ success: false, message: "Leave record not found" })
        }

        leave.startdate = new Date(startdate)
        leave.enddate = new Date(enddate)
        leave.title = title
        leave.reason = reason

        await leave.save()

        return res.status(200).json({ success: true, message: "Leave record updated successfully", data: leave })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal server error" })
    }
}

export const HandleUpdateLeavebyHR = async (req, res) => {
    try {
        const { leaveID, status, HRID } = req.body

        if (!leaveID || !status || !HRID) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }

        const leave = await Leave.findOne({ _id: leaveID, organizationID: req.ORGID })
        const HR = await Employee.findById(HRID)

        if (!leave) {
            return res.status(404).json({ success: false, message: "Leave record not found" })
        }

        if (!HR) {
            return res.status(404).json({ success: false, message: "HR not found" })
        }

        leave.status = status
        leave.approvedby = HRID

        await leave.save()
        return res.status(200).json({ success: true, message: "Leave record updated successfully", data: leave })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal server error" })
    }
}

export const HandleDeleteLeave = async (req, res) => {
    try {
        const { leaveID } = req.params
        const leave = await Leave.findOne({ _id: leaveID, organizationID: req.ORGID })

        if (!leave) {
            return res.status(404).json({ success: false, message: "Leave record not found" })
        }

        const employee = await Employee.findById(leave.employee)
        const index = employee.leaverequest.indexOf(leaveID)
        employee.leaverequest.splice(index, 1)

        await employee.save()
        await leave.deleteOne()

        return res.status(200).json({ success: true, message: "Leave record deleted successfully" })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal server error" })
    }
}

export const GetEmployeeLeaveSummary = async (req, res) => {
    try {
        const { employeeId } = req.params;
        const year = new Date().getFullYear(); // ✅ dynamic year

        // ✅ Get Leave Balance with populated leave type
        const leaveBalanceDoc = await LeaveBalance.findOne({
            year,
            isDeleted: false
        }).populate("leaveBalances.leaveId", "leaveTypeName").lean();

        if (!leaveBalanceDoc) {
            return res.status(404).json({
                success: false,
                message: "Leave balance not found"
            });
        }

        // ✅ Get approved leaves of employee
        const approvedLeaves = await Leave.find({
            employee: employeeId,
            status: "approved",
            startdate: {
                $gte: new Date(`${year}-01-01`),
                $lte: new Date(`${year}-12-31`)
            }
        }).populate("leaveType", "leaveTypeName");

        // ✅ Calculate leave usage
        const leaveUsageMap = {};

        approvedLeaves.forEach(leave => {
            const key = leave.leaveType?._id?.toString();
            if (!key) return;

            const oneDay = 24 * 60 * 60 * 1000;
            const days =
                Math.ceil(
                    (new Date(leave.enddate) - new Date(leave.startdate)) / oneDay
                ) + 1;

            leaveUsageMap[key] = (leaveUsageMap[key] || 0) + days;
        });

        const result = leaveBalanceDoc.leaveBalances.map(lb => {
            const id = lb.leaveId._id.toString();
            const used = leaveUsageMap[id] || 0;
        
            return {
                typeId: lb.leaveId._id,
                type: lb.leaveId.leaveTypeName,
                total: lb.balance,
                used,
                available: Math.max(lb.balance - used, 0)
            };
        });
        
        return res.status(200).json({
            success: true,
            employeeId,
            year,
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};