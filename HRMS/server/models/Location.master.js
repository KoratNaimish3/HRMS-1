import mongoose from "mongoose";

const LocationMasterSchema = new mongoose.Schema({
    stateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'statemaster'
    },
    countryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "countrymaster"
    },
    cityId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'citymaster'
    },
    pincodeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "pincodemaster"
    },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: () => new Date().toISOString() },
    updatedAt: { type: Date, default: () => new Date().toISOString() }
})

const Location = mongoose.model("locationMaster", LocationMasterSchema);

export default Location