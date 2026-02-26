import mongoose from 'mongoose';

const countrymaster = mongoose.Schema({
    countryName: { type: String },
    countryCode: { type: Number },
    active: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdAt: { type: Date, default: () => { return new Date().toISOString() } },
    updatedAt: { type: Date, default: () => { return new Date().toISOString() } }
});

countrymaster.index({ isDeleted: 1, countryName: 1, countryCode: 1 });


export const Country =  mongoose.model("countrymaster", countrymaster , "countrymaster");