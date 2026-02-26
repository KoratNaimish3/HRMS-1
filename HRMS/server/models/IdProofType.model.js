import mongoose from "mongoose";

const idProofTypeMaster = mongoose.Schema({
    IdProofType: { type: String },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: () => new Date().toISOString() },
    updatedAt: { type: Date, default: () => new Date().toISOString() },
});

export const idProofType = mongoose.model(
    "idProofTypeMaster",
    idProofTypeMaster,
);
