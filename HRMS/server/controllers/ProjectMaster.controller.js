import ProjectMaster from "../models/ProjectMaster.js"
import mongoose from "mongoose"
import ProjectResource from "../models/ProjectResouce.js"


export const handleAddProject = async (req, res) => {
    try {
        const { name, description, resources, status } = req.body

        console.log(req.body)


        const project = await ProjectMaster.create({
            name,
            description,
            status
        })

        if (resources && resources.length > 0) {

            const resourceDocs = resources.map(r => ({
                projectMaster: project._id,
                resource: r.employeeId,
                availability: r.availability,
                times: r.times,
                startDate: new Date().toISOString(),
                endDate: null,
            }))

            await ProjectResource.insertMany(resourceDocs)

        }

        return res.status(201).json({
            success: true,
            type: "AddProject",
            message: "Project created successfully",
            data: project
        })

    } catch (err) {
        console.log(err)
        return res.status(500).json({
            success: false,
            message: "Server error while creating project",
            error: err.message
        })
    }
}


export const handleGetProjects = async (req, res) => {
    try {

        const {
            page = 1,
            limit = 10,
            search = "",
            sortBy = "createdAt",
            sortOrder = "desc",
        } = req.query;

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        const projects = await ProjectMaster.find().lean()

        for (let project of projects) {
            const resources = await ProjectResource
                .find({ projectMaster: project._id, endDate: null })
                .populate("resource")

            project.resources = resources
        }

        return res.status(200).json({
            success: true,
            type: "GetProject",
            count: projects.length,
            data: projects
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Server error while fetching projects"
        })
    }
}


export const handleUpdateProject = async (req, res) => {
    try {
        const { ID } = req.params

        console.log(ID, req.body)

        const existingProject = await ProjectMaster.findById(ID)

        if (!existingProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            })
        }


        const updatedProject = await ProjectMaster.findByIdAndUpdate(
            ID,
            req.body,
            { new: true }
        )

        return res.status(200).json({
            success: true,
            type: "UpdateProject",
            message: "Project updated successfully",
            data: updatedProject
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Server error while updating project"
        })
    }
}

export const handleDeleteProject = async (req, res) => {
    try {

        const { ID } = req.params
        console.log(ID)

        const project = await ProjectMaster.findById(ID)

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            })
        }


        await ProjectMaster.findByIdAndUpdate(ID, { status: "end" })

        return res.status(200).json({
            success: true,
            type: "DeleteProject",
            message: "Project deleted successfully"
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Server error while deleting project"
        })
    }
}