import mongoose from "mongoose";
const { Schema } = mongoose;

/* -------------------- */
/*  History Sub Schema  */
/* -------------------- */
const LeaveHistorySchema = new Schema(
  {
    role: {
      type: String,
      enum: ["employee", "manager", "hr"],
      required: true
    },

    by: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true
    },

    status: {
      type: String,
      enum: ["requested", "approved", "declined", "re-requested"],
      required: true
    },

    remark: {
      type: String,
      trim: true
    },

    at: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

/* -------------------- */
/*    Leave Schema      */
/* -------------------- */
const LeaveSchema = new Schema(
  {
    employee: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
      index: true
    },

    // 🔥 Assigned at creation time (always visible in UI)
    reportingManager: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true
    },

    assignedHR: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true
    },

    organizationID: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true
    },

    subjectTitle: {
      type: String,
      required: true,
      trim: true
    },

    leaveType: {
      type: Schema.Types.ObjectId,
      ref: "leavetypeMaster",
      required: true
    },

    startdate: {
      type: Date,
      required: true
    },

    enddate: {
      type: Date,
      required: true
    },

    attachment: {
      type: String
    },

    // 🔥 Overall status (for filters & dashboard)
    status: {
      type: String,
      enum: ["pending", "approved", "declined"],
      default: "pending",
      index: true
    },

    consentWith: {
      type: String,
      enum: ["yes", "no", "to-be-discussed"],
      required: true
    },

    backupUser: {
      type: Schema.Types.ObjectId,
      ref: "Employee"
    },

    details: {
      type: String,
      trim: true
    },

    // 🔥 Timeline
    history: {
      type: [LeaveHistorySchema],
      default: []
    },

    isReRequested: {
      type: Boolean,
      default: false
    },

    reRequestCount: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true, // handles createdAt & updatedAt
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

/* -------------------- */
/*  Performance Index   */
/* -------------------- */
LeaveSchema.index({ employee: 1, organizationID: 1 });
LeaveSchema.index({ reportingManager: 1, status: 1 });
LeaveSchema.index({ assignedHR: 1, status: 1 });

/* -------------------- */
/*  Date Validation     */
/* -------------------- */
LeaveSchema.pre("save", function (next) {
  if (this.startdate > this.enddate) {
    return next(new Error("Start date cannot be after end date"));
  }
  next();
});

export const Leave = mongoose.model("Leave", LeaveSchema);
