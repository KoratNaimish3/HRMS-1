import ProjectResource from "../models/ProjectResouce.js"


export const handleAddProjectResource = async (req, res) => {
    try {
        const { projectMaster, resource, availability, times } = req.body

        if (!projectMaster || !resource) {
            return res.status(400).json({
                success: false,
                message: "Project and Resource are required fields."
            })
        }

        if (!availability || !times) {
            return res.status(400).json({
                success: false,
                message: "Availability and times are required."
            })
        }

        const newResource = await ProjectResource.create({
            projectMaster,
            resource,
            availability,
            times,
            startDate: new Date().toISOString(),
            endDate: null
        })

        return res.status(201).json({
            type: "AddProjectResource",
            success: true,
            message: "Project resource added successfully.",
        })

    } catch (error) {
        console.error("Add Project Resource Error:", error)

        return res.status(500).json({
            success: false,
            message: "Something went wrong while adding project resource.",
            error: error.message
        })
    }
}



export const handleUpdateProjectResource = async (req, res) => {
    try {
        const { resourceId } = req.params

        if (!resourceId) {
            return res.status(400).json({
                success: false,
                message: "Resource ID is required."
            })
        }

        const updatedResource = await ProjectResource.findByIdAndUpdate(
            resourceId,
            req.body,
            { new: true }
        )

        if (!updatedResource) {
            return res.status(404).json({
                success: false,
                message: "Project resource not found."
            })
        }

        return res.status(200).json({
            type: "UpdateProjectResource",
            success: true,
            message: "Project resource updated successfully.",
            data: updatedResource
        })

    } catch (error) {
        console.error("Update Project Resource Error:", error)

        return res.status(500).json({
            success: false,
            message: "Something went wrong while updating project resource.",
            error: error.message
        })
    }
}


export const handleRemoveProjectResource = async (req, res) => {
    try {
        const { resourceId } = req.params

        if (!resourceId) {
            return res.status(400).json({
                success: false,
                message: "Resource ID is required."
            })
        }

        const updatedResource = await ProjectResource.findByIdAndUpdate(
            resourceId,
            { endDate: new Date().toISOString() },
            { new: true }
        )

        if (!updatedResource) {
            return res.status(404).json({
                success: false,
                message: "Project resource not found."
            })
        }

        return res.status(200).json({
            type: "DeleteProjectResource",
            success: true,
            message: "Project resource removed successfully.",
            data: updatedResource
        })

    } catch (error) {
        console.error("Remove Project Resource Error:", error)

        return res.status(500).json({
            success: false,
            message: "Something went wrong while removing project resource.",
            error: error.message
        })
    }
}