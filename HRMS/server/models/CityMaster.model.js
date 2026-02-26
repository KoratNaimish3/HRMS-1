import mongoose from 'mongoose';

const cityMaster = mongoose.Schema({
    city: { type: String },
    stateId: { type: mongoose.Schema.Types.ObjectId, ref: 'statemaster' },
    countryId: { type: mongoose.Schema.Types.ObjectId, ref: 'countrymaster' },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: () => new Date().toISOString() },
    updatedAt: { type: Date, default: () => new Date().toISOString() }
});


cityMaster.index({ isDeleted: 1, countryId: 1, stateId: 1 });

cityMaster.index({ city: 1 });

cityMaster.index({ active: 1 });

export const City = mongoose.model("citymaster", cityMaster, "citymaster");