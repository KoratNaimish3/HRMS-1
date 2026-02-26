import mongoose from "mongoose"

const EMPExperienceSchema = new mongoose.Schema({

    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    designation: { type: String, required: true },

    startDate: { type: Date, required: true },

    endDate: { type: Date, default: null },

    isCurrent: { type: Boolean, default: false },

    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }

})


EMPExperienceSchema.index(
  { employeeId: 1, isCurrent: 1 },
  { unique: true, partialFilterExpression: { isCurrent: true } }
);

const EMPExperience = mongoose.model("employeeexperience", EMPExperienceSchema)

export default EMPExperience