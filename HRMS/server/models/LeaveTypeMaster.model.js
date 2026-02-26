import mongoose from "mongoose";

const leaveTypeSchema = new mongoose.Schema({
    leaveTypeName: { type: String, required: true, trim: true },
    leaveTypeDescription: { type: String, trim: true },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: () => new Date().toISOString() },
    updatedAt: { type: Date, default: () => new Date().toISOString() },
});
 

leaveTypeSchema.index({ isDeleted: 1, leaveTypeName: 1 });
leaveTypeSchema.index({ leaveTypeName: 1 });
leaveTypeSchema.index({ active: 1 });

export const LeaveType = mongoose.model("leavetypeMaster", leaveTypeSchema);