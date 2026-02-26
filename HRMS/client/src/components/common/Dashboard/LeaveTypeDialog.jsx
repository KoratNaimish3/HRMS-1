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
    HandleDeleteHRLeaveType,
    HandlePatchHRLeaveType
} from "../../../redux/Thunks/HRLeaveTypePageThunk.js"


export const EditLeaveTypeDialogBox = ({ leaveTypeID, icon, buttonClass }) => {

    const dispatch = useDispatch()
    const HRLeaveTypeState = useSelector(
        (state) => state.HRLeaveTypePageReducer
    )

    const LeaveTypeData = HRLeaveTypeState.data?.find(
        leaveType => leaveType._id === leaveTypeID
    )

    const [open, setOpen] = useState(false)

    const [formdata, setformdata] = useState({
        leaveTypeName: "",
        leaveTypeDescription: "",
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
        if (LeaveTypeData) {
            setformdata({
                leaveTypeName: LeaveTypeData.leaveTypeName || "",
                leaveTypeDescription: LeaveTypeData.leaveTypeDescription || "",
                status: LeaveTypeData.active ? "active" : "inactive"
            })
        }
    }, [LeaveTypeData, leaveTypeID])

    const UpdateLeaveType = () => {
        dispatch(
            HandlePatchHRLeaveType({
                apiroute: `UPDATE.${leaveTypeID}`,
                data: formdata
            })
        )
        setOpen(false)
    }

    if (!LeaveTypeData) return null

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

            <DialogContent className="max-w-[90vw] md:max-w-[520px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-indigo-800">
                        Edit Leave Type
                    </DialogTitle>
                    <DialogDescription>
                        Update Leave Type information
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4">

                    {/* Leave Type Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Leave Type Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="leaveTypeName"
                            value={formdata.leaveTypeName}
                            onChange={handleformchange}
                            placeholder="e.g. Casual Leave"
                            maxLength={50}
                            className="w-full px-4 py-3 border-2 rounded-xl"
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Description
                        </label>
                        <textarea
                            name="leaveTypeDescription"
                            value={formdata.leaveTypeDescription}
                            onChange={handleformchange}
                            rows={3}
                            className="w-full px-4 py-3 border-2 rounded-xl resize-none"
                        />
                    </div>

                    {/* Status */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Leave Type Status <span className="text-red-500">*</span>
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
                            onClick={UpdateLeaveType}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white"
                        >
                            Update Leave Type
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}



export const DeleteLeaveTypeDialogBox = ({
    leaveTypeID,
    leaveTypeName,
    icon,
    buttonClass
}) => {

    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const DeleteLeaveType = () => {
        dispatch(
            HandleDeleteHRLeaveType({
                apiroute: `DELETE.${leaveTypeID}`
            })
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
                        Delete Leave Type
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
                                "{leaveTypeName}"
                            </span>{" "}
                            Leave Type?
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
                            onClick={DeleteLeaveType}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete Leave Type
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
