import mongoose, { Schema } from "mongoose";

const leavebalanceSchema = new mongoose.Schema({
    leaveBalances: [
        {
            leaveId: {
                type: Schema.Types.ObjectId,
                ref: "leavetypeMaster",
                required: true
            },
            balance: {
                type: Number,
                default: 0
            }
        }
    ],

    year: {
        type: Number,
        required: true,
        unique: true // 🔥 important (1 year = 1 record)
    },

    isDeleted: { type: Boolean, default: false },

    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

// 🔥 Index for performance
leavebalanceSchema.index({ year: 1, isDeleted: 1 });

const LeaveBalance = mongoose.model("leavebalance", leavebalanceSchema);

export default LeaveBalance;