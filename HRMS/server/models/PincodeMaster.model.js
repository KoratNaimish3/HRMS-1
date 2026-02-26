import mongoose from 'mongoose';

const pincodeMaster = mongoose.Schema({
    pincode: { type: String, required: true },
    cityId: { type: mongoose.Schema.Types.ObjectId, ref: 'citymaster' },
    stateId: { type: mongoose.Schema.Types.ObjectId, ref: 'statemaster' },
    countryId: { type: mongoose.Schema.Types.ObjectId, ref: 'countrymaster' },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: () => new Date().toISOString() },
    updatedAt: { type: Date, default: () => new Date().toISOString() }
});


pincodeMaster.index({ isDeleted: 1, pincode: 1, cityId: 1 });

export const Pincode = mongoose.model("pincodemaster", pincodeMaster, "pincodemaster");