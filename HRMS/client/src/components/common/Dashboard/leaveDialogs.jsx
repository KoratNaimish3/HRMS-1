import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useEffect } from "react"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { HandleGetBackupUsers, HandlePostLeave } from "../../../redux/Thunks/LeaveThunk"

import { gradientStyles } from "../../../utils/themeStyles.js"
import { HandleGetHRLeaveType } from "../../../redux/Thunks/HRLeaveTypePageThunk.js"

export const AddLeaveRequestDialog = ({ themeColor = "blue" }) => {
    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const [backupUsers, setBackupUsers] = useState([])

    const dispatch = useDispatch()
    const LeaveReducer = useSelector((state) => state.LeaveReducer)
    const LeaveTypeState = useSelector((state) => state.HRLeaveTypePageReducer);

    const [open, setOpen] = useState(false)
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

    useEffect(() => {
        dispatch(HandleGetBackupUsers({ apiroute: "BACKUP_USER" }))
        dispatch(HandleGetHRLeaveType({ apiroute: "GETALL" }))
    }, [])


    useEffect(() => {

        if (LeaveReducer.backupUser != null) {
            if (LeaveReducer.backupUser.length > 0) {
                setBackupUsers(LeaveReducer.backupUser)
            }
        }

    }, [LeaveReducer])


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const fd = new FormData();

            fd.append("title", formData.subjectTitle);
            fd.append("leaveType", formData.leaveType);
            fd.append("startdate", formData.startDate);
            fd.append("enddate", formData.endDate);
            fd.append("backupUser", formData.backupUser);
            fd.append("consentWith", formData.consentWith);
            fd.append("details", formData.details);

            if (formData.attachment) {
                fd.append("attachment", formData.attachment);
            }

            // 🔥 Wait for leave creation
            await dispatch(
                HandlePostLeave({ apiroute: "ADDLEAVE", data: fd })
            ).unwrap();

            // 🔥 Now refresh My Leave list
            const session = getUserSession();
            const employeeId = session?.id;

            await dispatch(
                HandleGetMyLeaves({
                    apiroute: "GETMYLEAVE",
                    employeeId,
                    query: {}
                })
            ).unwrap();

            // Reset form
            setFormData({
                subjectTitle: "",
                leaveType: "",
                startDate: "",
                endDate: "",
                backupUser: "",
                attachment: null,
                consentWith: "",
                details: ""
            });

            setOpen(false);

        } catch (error) {
            console.error("Leave submit failed:", error);
        }
    };

    const handleInputChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className={`bg-gradient-to-r ${currentGradient} md:px-3 flex md:py-2 md:text-[16px] h-[40px] min-[250px]:px-2 min-[250px]:py-1 min-[250px]:text-sm text-white font-[600] rounded-lg transition-all shadow-md hover:shadow-lg`}>
                + Add New Request
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] sm:max-w-[85vw] lg:max-w-[60vw] max-h-[90vh] overflow-y-auto bg-white shadow-lg">
                <div className="add-leave-request-container flex flex-col gap-6">
                    {/* Header */}
                    <div className="heading border-b-2 border-blue-200 pb-4">
                        <h1 className="font-bold text-3xl text-blue-800 flex items-center gap-3">
                            <span className="bg-blue-100 p-2 rounded-lg">📝</span>
                            Add New Leave Request
                        </h1>
                        <p className="text-sm text-gray-600 mt-2">Fill out the form below to submit a new leave request</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-container grid md:grid-cols-2 gap-4">
                            {/* Subject Title */}
                            <div className="form-group md:col-span-2">
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                    Subject Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.subjectTitle}
                                    onChange={(e) => handleInputChange("subjectTitle", e.target.value)}
                                    placeholder="Enter subject title"
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                    required
                                />
                            </div>

                            {/* Leave Type */}
                            <div className="form-group">
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                    Leave Type <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={formData.leaveType}
                                    onChange={(e) => handleInputChange("leaveType", e.target.value)}
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                                    required
                                >
                                    <option value="">Select Leave Type</option>
                                    {LeaveTypeState?.data?.map((leaveType) => (
                                        <option value={leaveType._id}>{leaveType.leaveTypeName}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Backup User */}
                            <div className="form-group">
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                    Backup User
                                </label>

                                <select
                                    value={formData.backupUser}
                                    onChange={(e) => handleInputChange("backupUser", e.target.value)}
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5"
                                >
                                    <option value="">Select Backup User</option>

                                    {backupUsers?.map(user => (
                                        <option key={user._id} value={user._id}>
                                            {user.firstname} {user.lastname}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Start Date */}
                            <div className="form-group">
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                    Start Date <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    value={formData.startDate}
                                    onChange={(e) => handleInputChange("startDate", e.target.value)}
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                    required
                                />
                            </div>

                            {/* End Date */}
                            <div className="form-group">
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                    End Date <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    value={formData.endDate}
                                    onChange={(e) => handleInputChange("endDate", e.target.value)}
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors"
                                    required
                                />
                            </div>

                            {/* Attachment */}
                            <div className="form-group md:col-span-2">
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                    Attachment
                                </label>
                                <input
                                    type="file"
                                    onChange={(e) => handleInputChange("attachment", e.target.files[0])}
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors cursor-pointer"
                                />
                            </div>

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
                            <div className="form-group md:col-span-2">
                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                    Details
                                </label>
                                <textarea
                                    value={formData.details}
                                    onChange={(e) => handleInputChange("details", e.target.value)}
                                    placeholder="Enter additional details about your leave request"
                                    rows={4}
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                                />
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end gap-3 pt-6 border-t-2 border-gray-200 mt-6">
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors shadow-md"
                            >
                                Submit Request
                            </button>
                        </div>
                    </form>
                </div>
            </DialogContent>
        </Dialog>
    )
}
