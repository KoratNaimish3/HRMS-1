import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { HandleReRequestLeave, HandleGetBackupUsers } from "../../../redux/Thunks/LeaveThunk"
import { HandleGetHRLeaveType } from "../../../redux/Thunks/HRLeaveTypePageThunk"
import { gradientStyles } from "../../../utils/themeStyles"

export const ReRequestLeaveDialog = ({
    leave,
    open,
    setOpen,
    onSuccess,
    themeColor = "blue"
}) => {

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const dispatch = useDispatch()
    const LeaveReducer = useSelector((state) => state.LeaveReducer)
    const LeaveTypeState = useSelector((state) => state.HRLeaveTypePageReducer)

    const [backupUsers, setBackupUsers] = useState([])
    
    const [isSubmitting, setIsSubmitting] = useState(false)

    const [formData, setFormData] = useState({
        subjectTitle: "",
        leaveType: "",
        startDate: "",
        endDate: "",
        backupUser: "",
        attachment: null,
        consentWith: "",
        details: ""
    })

    /* ============================= */
    /* 🔥 Load Initial Data         */
    /* ============================= */

    useEffect(() => {
        dispatch(HandleGetBackupUsers({ apiroute: "BACKUP_USER" }))
        dispatch(HandleGetHRLeaveType({ apiroute: "GETALL" }))
    }, [])

    useEffect(() => {
        if (LeaveReducer.backupUser) {
            setBackupUsers(LeaveReducer.backupUser)
        }
    }, [LeaveReducer])

    /* ============================= */
    /* 🔥 Prefill Data              */
    /* ============================= */

    useEffect(() => {
        if (leave) {
            setFormData({
                subjectTitle: leave.subjectTitle || "",
                leaveType: leave.leaveType?._id || "",
                startDate: leave.startdate?.split("T")[0] || "",
                endDate: leave.enddate?.split("T")[0] || "",
                backupUser: leave.backupUser?._id || "",
                attachment: null,
                consentWith: leave.consentWith || "",
                details: leave.details || ""
            })
        }
    }, [leave])

    /* ============================= */
    /* 🔥 Handle Input              */
    /* ============================= */

    const handleInputChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    /* ============================= */
    /* 🔥 Submit Re-Request         */
    /* ============================= */

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setIsSubmitting(true)

            const fd = new FormData()

            fd.append("leaveId", leave._id)
            fd.append("title", formData.subjectTitle)
            fd.append("startdate", formData.startDate)
            fd.append("enddate", formData.endDate)
            fd.append("backupUser", formData.backupUser)
            fd.append("consentWith", formData.consentWith)
            fd.append("details", formData.details)

            if (formData.attachment) {
                fd.append("attachment", formData.attachment)
            }

            await dispatch(
                HandleReRequestLeave({
                    apiroute: "REREQUESTLEAVE",
                    data: fd
                })
            ).unwrap()

            setOpen(false)

            onSuccess && onSuccess()

        } catch (error) {
            console.error("Re-request failed:", error)
        } finally {
            setIsSubmitting(false)
        }
    }

    /* ============================= */
    /* 🔥 UI                        */
    /* ============================= */

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            
            <DialogContent className="max-w-[60vw] max-h-[90vh] overflow-y-auto bg-white">
                <div className="flex flex-col gap-6">

                    <h2 className="text-2xl font-bold text-blue-800">
                        Re-Request Leave
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="grid md:grid-cols-2 gap-4">

                            {/* Subject */}
                            <input
                                type="text"
                                value={formData.subjectTitle}
                                onChange={(e) => handleInputChange("subjectTitle", e.target.value)}
                                className="border p-2 rounded"
                                required
                            />

                            {/* Leave Type (DISABLED) */}
                            <select
                                value={formData.leaveType}
                                disabled
                                className="border p-2 rounded bg-gray-100"
                            >
                                {LeaveTypeState?.data?.map(type => (
                                    <option key={type._id} value={type._id}>
                                        {type.leaveTypeName}
                                    </option>
                                ))}
                            </select>

                            {/* Dates */}
                            <input
                                type="date"
                                value={formData.startDate}
                                onChange={(e) => handleInputChange("startDate", e.target.value)}
                                required
                            />

                            <input
                                type="date"
                                value={formData.endDate}
                                onChange={(e) => handleInputChange("endDate", e.target.value)}
                                required
                            />

                            {/* Backup */}
                            <select
                                value={formData.backupUser}
                                onChange={(e) => handleInputChange("backupUser", e.target.value)}
                            >
                                <option value="">Select Backup</option>
                                {backupUsers.map(u => (
                                    <option key={u._id} value={u._id}>
                                        {u.firstname} {u.lastname}
                                    </option>
                                ))}
                            </select>

                            {/* Attachment */}
                            <input
                                type="file"
                                onChange={(e) => handleInputChange("attachment", e.target.files[0])}
                            />

                            {/* Consent With */}
                            <div className="form-group md:col-span-2">
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                    Consent With? <span className="text-red-500">*</span>
                                </label>
                                <div className="flex gap-6">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="consentWith"
                                            value="yes"
                                            checked={formData.consentWith === "yes"}
                                            onChange={(e) => handleInputChange("consentWith", e.target.value)}
                                            className="w-4 h-4 text-blue-700 focus:ring-blue-500"
                                            required
                                        />
                                        <span className="text-gray-700">Yes</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="consentWith"
                                            value="no"
                                            checked={formData.consentWith === "no"}
                                            onChange={(e) => handleInputChange("consentWith", e.target.value)}
                                            className="w-4 h-4 text-blue-700 focus:ring-blue-500"
                                        />
                                        <span className="text-gray-700">No</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="consentWith"
                                            value="to-be-discussed"
                                            checked={formData.consentWith === "to-be-discussed"}
                                            onChange={(e) => handleInputChange("consentWith", e.target.value)}
                                            className="w-4 h-4 text-blue-700 focus:ring-blue-500"
                                        />
                                        <span className="text-gray-700">To Be Discussed</span>
                                    </label>
                                </div>
                            </div>

                            {/* Details */}
                            <textarea
                                value={formData.details}
                                onChange={(e) => handleInputChange("details", e.target.value)}
                                className="md:col-span-2 border p-2 rounded"
                            />

                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            <button type="button" onClick={() => setOpen(false)}>
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-blue-700 text-white px-4 py-2 rounded"
                            >
                                {isSubmitting ? "Submitting..." : "Submit"}
                            </button>
                        </div>

                    </form>
                </div>
            </DialogContent>
        </Dialog>
    )
}
