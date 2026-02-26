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
import {
    HandleDeleteHRJobType,
    HandlePatchHRJobType
} from "../../../redux/Thunks/HRJobTypePageThunk.js"



export const EditJobTypeDialogBox = ({ jobTypeID, icon, buttonClass }) => {

    const dispatch = useDispatch()
    const HRJobTypeState = useSelector((state) => state.HRJobTypePageReducer)

    const JobTypeData = HRJobTypeState.data?.find(
        jobType => jobType._id === jobTypeID
    )

    const [open, setOpen] = useState(false)

    const [formdata, setformdata] = useState({
        jobTypeTitle: "",
        status: "active",
    })

    const handleformchange = (e) => {
        const { name, value } = e.target
        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }

    useEffect(() => {
        if (JobTypeData) {
            setformdata({
                jobTypeTitle: JobTypeData.jobTypeTitle || "",
                status: JobTypeData.active ? "active" : "inactive"
            })
        }
    }, [JobTypeData, jobTypeID])

    const UpdateJobType = () => {
        dispatch(HandlePatchHRJobType({
            apiroute: `UPDATE.${jobTypeID}`,
            data: formdata
        }))
        setOpen(false)
    }

    if (!JobTypeData) return null

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-green-800">
                        Edit Job Type
                    </DialogTitle>
                    <DialogDescription>
                        Update Job Type information
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4">

                    {/* Job Type Title */}
                    <div className="form-group space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Job Type Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="jobTypeTitle"
                            value={formdata.jobTypeTitle}
                            onChange={handleformchange}
                            placeholder="e.g. Full Time"
                            maxLength={50}
                            className="w-full px-4 py-3 border-2 rounded-xl"
                        />
                    </div>

                    {/* Status */}
                    <div className="form-group space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Job Type Status <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="status"
                            value={formdata.status}
                            onChange={handleformchange}
                            className="w-full px-4 py-3 border-2 rounded-xl bg-white"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-2 mt-4">
                        <Button
                            variant="outline"
                            onClick={() => setOpen(false)}
                            className="border-2 border-gray-300 hover:bg-gray-100"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={UpdateJobType}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            Update Job Type
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}



export const DeleteJobTypeDialogBox = ({ jobTypeID, jobTypeTitle, icon, buttonClass }) => {

    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const DeleteJobType = () => {
        dispatch(
            HandleDeleteHRJobType({ apiroute: `DELETE.${jobTypeID}` })
        )
        setOpen(false)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[90vw] md:max-w-[400px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-red-800">
                        Delete Job Type
                    </DialogTitle>
                    <DialogDescription>
                        This action cannot be undone
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-6 py-4">
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                        <p className="text-center text-gray-700 font-semibold">
                            Are you sure you want to delete{" "}
                            <span className="text-red-700 font-bold">
                                "{jobTypeTitle}"
                            </span>{" "}
                            Job Type?
                        </p>
                    </div>

                    <div className="flex justify-center gap-3">
                        <Button
                            variant="outline"
                            onClick={() => setOpen(false)}
                            className="border-2 border-gray-300 hover:bg-gray-100"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={DeleteJobType}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete Job Type
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
