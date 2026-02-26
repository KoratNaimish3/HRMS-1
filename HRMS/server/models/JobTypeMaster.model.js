import mongoose from "mongoose";

const jobTypeMaster = mongoose.Schema({
    jobTypeTitle: { type: String },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: () => new Date().toISOString() },
    updatedAt: { type: Date, default: () => new Date().toISOString() },
});

export const JobTypeMaster = mongoose.model(
    "jobTypeMaster",
    jobTypeMaster,
    "jobTypeMaster"
);
