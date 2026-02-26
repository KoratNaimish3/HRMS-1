import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { HandleDeleteProjectMaster, HandlePatchProjectMaster } from "@/redux/Thunks/ProjectMasterThunk"
import { Label } from "recharts"
import { HandleDeleteProjectResource, HandlePatchProjectResource, HandlePostProjectResource } from "@/redux/Thunks/ProjectResourceThunk"


export const EditProjectDialogBox = ({ projectID, icon, buttonClass }) => {

    const dispatch = useDispatch()
    const ProjectMasterData = useSelector((state) => state.ProjectMasterReduceer)
    const HREmployeesState = useSelector((state) => state.HREmployeesPageReducer)

    const ProjectData = ProjectMasterData.data?.find(
        project => project._id === projectID
    )

    const [open, setOpen] = useState(false)

    //normal

    const [formdata, setFormdata] = useState({
        name: "",
        description: "",
        status: "Active"
    })
    const [resources, setResources] = useState([])


    useEffect(() => {
        if (ProjectData) {
            setFormdata({
                name: ProjectData.name || "",
                description: ProjectData.description || "",
                status: ProjectData.status || "Active"
            })

            setResources(ProjectData.resources || [])
        }
    }, [ProjectData, projectID])


    const handleBasicChange = (e) => {
        const { name, value } = e.target
        setFormdata(prev => ({ ...prev, [name]: value }))
    }


    const [editMode, setEditMode] = useState(false)
    const [editResourceId, setEditResourceId] = useState("")


    //add resource 
    const [newResource, setNewResource] = useState({
        resource: "",
        availability: "",
        times: ""
    })

    const handleNewResourceChange = (e) => {
        const { name, value } = e.target
        setNewResource(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleAddResource = () => {

        const hours = Number(newResource.times);

        if (!newResource.resource) {
            alert("Please select employee");
            return;
        }

        if (!newResource.availability) {
            alert("Please select availability");
            return;
        }

        if (!hours || hours <= 0) {
            alert("Please enter valid hours");
            return;
        }

        if (newResource.availability === "daily" && hours > 24) {
            alert("Daily hours cannot exceed 24");
            return;
        }

        if (newResource.availability === "weekly" && hours > 168) {
            alert("Weekly hours cannot exceed 168");
            return;
        }

        if (newResource.availability === "monthly" && hours > 720) {
            alert("Monthly hours cannot exceed 720");
            return;
        }


        editMode
            ?
            (dispatch(HandlePatchProjectResource({ apiroute: `UPDATE.${editResourceId}`, data: newResource })))
            :
            (dispatch(HandlePostProjectResource({ apiroute: "CREATE", data: { projectMaster: ProjectData._id, ...newResource } })))


        setNewResource({
            resource: "",
            availability: "",
            times: ""
        })

        
        setEditMode(false)
        setEditResourceId("")
        setOpen(false)
    }

    //delete resource
    const handleRemoveResource = (resourceId) => {
        dispatch(HandleDeleteProjectResource({ apiroute: `DELETE.${resourceId}`, }))

        setOpen(false)
    }



    //edit resource
    const handleEditResource = (data) => {
        setEditMode(true)
        setEditResourceId(data._id)

        setNewResource({
            resource: data.resource._id,
            availability: data.availability,
            times: data.times
        })
    }


    const UpdateProject = () => {
        dispatch(HandlePatchProjectMaster({
            apiroute: `UPDATE.${projectID}`,
            data: formdata
        }))
        setOpen(false)
    }

    if (!ProjectData) return null



    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className={`transition-all duration-300 ${buttonClass}`}
                >
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[0vw] md:max-w-3xl ">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-blue-800">
                        Edit Project
                    </DialogTitle>
                    <DialogDescription>
                        Update Project information
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 gap-3">

                    {/* Project Name */}
                    <div>
                        <label className="text-sm font-semibold">
                            Project Name *
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formdata.name}
                            onChange={handleBasicChange}
                            className="w-full px-4 py-1 border-2 rounded-xl"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="text-sm font-semibold">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formdata.description}
                            onChange={handleBasicChange}
                            className="w-full px-4 py-1 border-2 rounded-xl"
                        />
                    </div>


                    {/* Status */}
                    <div div >
                        <label className="text-sm font-semibold">
                            Status *
                        </label>
                        <select
                            name="status"
                            value={formdata.status}
                            onChange={handleBasicChange}
                            className="w-full px-4 py-1 border-2 rounded-xl"
                        >
                            <option value="not_started">Not Started</option>
                            <option value="in_progress">in progress</option>
                            <option value="completed">completed</option>
                            <option value="active">active</option>
                            <option value="pause">pause</option>
                            <option value="closed">closed</option>
                        </select>
                    </div>

                </div>

                <div >
                    <h1 className="text-md mt-2 font-bold mb-5">Project Resources</h1>

                    {/* ================= Existing Resources List ================= */}
                    <div className="grid grid-cols-3 gap-2">
                        {resources?.map((res, index) => (
                            <div key={res._id} className="experience-card mb-5 border p-4 rounded-lg">

                                <h3>
                                    {res.resource?.firstname} {res.resource?.lastname}
                                </h3>

                                <p className="duration">
                                    {res.availability} - {res.times} hrs
                                </p>


                                <div className="flex gap-5 mt-2">
                                    <button
                                        className="text-blue-600 text-sm"
                                        onClick={() => handleEditResource(res)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="text-red-600 text-sm"
                                        onClick={() => handleRemoveResource(res._id)}
                                    >
                                        Remove
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>


                <h1 className="font-semibold">{editMode ? "Edit" : "Add"} Resource</h1>

                <div className="grid grid-cols-4 gap-5 ">

                    <div>
                        <label>Employee</label>
                        <select
                            name="resource"
                            value={newResource.resource}
                            onChange={handleNewResourceChange}
                        >
                            <option value="">Select Employee</option>
                            {HREmployeesState?.data?.map((emp) => {
                                const lastExperience = emp?.EmpExperience?.[emp.EmpExperience.length - 1];

                                return (
                                    <option key={emp._id} value={emp._id}>
                                        {emp.firstname} {emp.lastname}
                                        {lastExperience ? ` - ${lastExperience.designation}` : " - Fresher"}
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    <div>
                        <label>Availability</label><br />
                        <select
                            name="availability"
                            value={newResource.availability}
                            onChange={handleNewResourceChange}
                        >
                            <option value="">Select</option>
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                        </select>
                    </div>

                    <div>
                        <label>Times (Hours)</label>
                        <input
                            type="number"
                            name="times"
                            className="border"
                            value={newResource.times}
                            onChange={handleNewResourceChange}
                        />
                    </div>

                    <div className="">
                        <button
                            type="button"
                            onClick={handleAddResource}
                            className="bg-blue-600 text-white px-3 py-1 rounded"
                        >
                            {editMode ? "Edit" : "Add"}
                        </button>
                    </div>

                </div>


                <div className="flex justify-end gap-2 mt-4">
                    <Button
                        variant="outline"
                        onClick={() => setOpen(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={UpdateProject}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        Update Project
                    </Button>
                </div>

            </DialogContent>
        </Dialog >
    )
}

export const DeleteProjectDialogBox = ({
    projectID,
    projectName,
    icon,
    buttonClass
}) => {

    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const DeleteProject = () => {
        console.log("Hiii")
        dispatch(
            HandleDeleteProjectMaster({ apiroute: `DELETE.${projectID}` })
        )
        setOpen(false)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className={`transition-all duration-300 ${buttonClass}`}
                >
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[90vw] md:max-w-[400px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-red-800">
                        Delete Project
                    </DialogTitle>
                    <DialogDescription>
                        This action cannot be undone
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-6 py-4">
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                        <p className="text-center font-semibold">
                            Are you sure you want to delete{" "}
                            <span className="text-red-700 font-bold">
                                "{projectName}"
                            </span>{" "}
                            project?
                        </p>
                    </div>

                    <div className="flex justify-center gap-3">
                        <Button
                            variant="outline"
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={DeleteProject}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete Project
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}