import mongoose from 'mongoose';

const holidayMaster = mongoose.Schema({
    holidayName: { type: String },
    date:{type:Date},
    stateId: { type: mongoose.Schema.Types.ObjectId, ref: 'statemaster' },
    countryId: { type: mongoose.Schema.Types.ObjectId, ref: 'countrymaster' },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: () => new Date().toISOString() },
    updatedAt: { type: Date, default: () => new Date().toISOString() }
});


holidayMaster.index({ isDeleted: 1, stateId: 1, holidayName: 1 });
holidayMaster.index({ holidayName: 1 });
holidayMaster.index({ active: 1 });

export const Holiday =  mongoose.model("holidaymaster", holidayMaster);