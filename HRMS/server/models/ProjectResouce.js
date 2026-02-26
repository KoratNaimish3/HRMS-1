import mongoose from "mongoose"

const projectResourceSchema = new mongoose.Schema({

    projectMaster : {
        type:mongoose.Schema.Types.ObjectId,
        ref:"ProjectMaster"
    },

    resource: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    },

    availability: {
        type: String,
        enum: ["daily", "weekly", "monthly"]
    },

    times: Number,

    startDate: {
        type: Date,
    },

    endDate: {
        type: Date,
    }


}, { timestamps: true })

const ProjectResource = mongoose.model("ProjectResource", projectResourceSchema)
export default ProjectResource