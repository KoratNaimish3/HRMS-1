import mongoose from 'mongoose';

const timeZoneMaster = mongoose.Schema({
    timeZoneMasterTitle: { type: String },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: () => { return new Date().toISOString() } },
    updatedAt: { type: Date, default: () => { return new Date().toISOString() } }
});

export const TimezoneMaster = mongoose.model("timeZoneMaster", timeZoneMaster, "timeZoneMaster");