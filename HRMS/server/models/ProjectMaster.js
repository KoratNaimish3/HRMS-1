import mongoose from "mongoose"

const projectSchema = new mongoose.Schema({

    name: { type: String, required: true },

    description: String,

    status: {
        type: String,
        default: "Active"
    },

}, { timestamps: true })

const ProjectMaster = mongoose.model("ProjectMaster", projectSchema)
export default ProjectMaster