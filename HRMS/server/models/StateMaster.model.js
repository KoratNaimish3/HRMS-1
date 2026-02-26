import mongoose from 'mongoose';

const stateMasterSchema = mongoose.Schema({
    stateName: { type: String },
    stateCode: { type: String },
    countryId: { type: mongoose.Schema.Types.ObjectId, ref: 'countrymaster' },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }

});


stateMasterSchema.index({
  isDeleted: 1,
  countryId: 1,
  stateName: 1
});


export const StateMaster = mongoose.model("statemaster", stateMasterSchema, "statemaster");