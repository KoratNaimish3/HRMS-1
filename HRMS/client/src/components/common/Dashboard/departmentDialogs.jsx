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
import { CommonStateHandler } from "../../../utils/commonhandler.js"
import { useDispatch, useSelector } from "react-redux"
import { HandlePatchHRDepartments, HandleDeleteHRDepartments } from "../../../redux/Thunks/HRDepartmentPageThunk.js"

// Department Details Dialog Box
export const DepartmentDetailsDialogBox = ({ DepartmentID, icon, buttonClass }) => {
    const HRDepartmentState = useSelector((state) => state.HRDepartmentPageReducer)
    const departmentData = HRDepartmentState.data?.find(dept => dept._id === DepartmentID)

    if (!departmentData) return null

    return (
        <div className="department-details-dialog">
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                        {icon}
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[90vw] md:max-w-[60vw] lg:max-w-[50vw] max-h-[90vh] overflow-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-800">Department Details</DialogTitle>
                        <DialogDescription>View complete information about this department</DialogDescription>
                    </DialogHeader>
                    <div className="department-details-content grid gap-6 py-4">
                        <div className="detail-section bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
                            <h3 className="text-sm font-semibold text-gray-600 mb-2">Department Name</h3>
                            <p className="text-lg font-bold text-blue-700">{departmentData.name}</p>
                        </div>

                        <div className="detail-section bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                            <h3 className="text-sm font-semibold text-gray-600 mb-2">Description</h3>
                            <p className="text-base text-gray-700">{departmentData.description || "No description available"}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="detail-section bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                                <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Employees</h3>
                                <p className="text-2xl font-bold text-green-700">{departmentData.employees?.length || 0}</p>
                            </div>

                            <div className="detail-section bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-lg">
                                <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Notices</h3>
                                <p className="text-2xl font-bold text-orange-700">{departmentData.notice?.length || 0}</p>
                            </div>
                        </div>

                        {departmentData.employees && departmentData.employees.length > 0 && (
                            <div className="detail-section bg-white p-4 rounded-lg border-2 border-blue-200">
                                <h3 className="text-sm font-semibold text-gray-600 mb-3">Employees in this Department</h3>
                                <div className="grid gap-2 max-h-48 overflow-auto">
                                    {departmentData.employees.map((emp, index) => (
                                        <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded-md">
                                            <span className="text-blue-700 font-medium">{emp.firstname} {emp.lastname}</span>
                                            <span className="text-gray-500 text-sm">({emp.email})</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

// Edit Department Dialog Box
export const EditDepartmentDialogBox = ({ DepartmentID, icon, buttonClass }) => {
    const dispatch = useDispatch()
    const HRDepartmentState = useSelector((state) => state.HRDepartmentPageReducer)
    const departmentData = HRDepartmentState.data?.find(dept => dept._id === DepartmentID)
    const [open, setOpen] = useState(false)

    const [formdata, setformdata] = useState({
        name: "",
        description: ""
    })

    useEffect(() => {
        if (departmentData) {
            setformdata({
                name: departmentData.name || "",
                description: departmentData.description || ""
            })
        }
    }, [departmentData, DepartmentID])

    const handleform = (event) => {
        CommonStateHandler(formdata, setformdata, event)
    }

    const UpdateDepartment = () => {
        dispatch(HandlePatchHRDepartments({
            apiroute: "UPDATE",
            data: {
                departmentID: DepartmentID,
                UpdatedDepartment: formdata
            }
        }))
        setOpen(false)
    }

    if (!departmentData) return null

    return (
        <div className="edit-department-dialog">
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                        {icon}
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-green-800">Edit Department</DialogTitle>
                        <DialogDescription>Update department information</DialogDescription>
                    </DialogHeader>
                    <div className="edit-department-form flex flex-col gap-4 py-4">
                        <div className="form-group">
                            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                                Department Name
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                value={formdata.name}
                                onChange={handleform}
                                placeholder="Enter Department Name"
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={formdata.description}
                                onChange={handleform}
                                rows="4"
                                placeholder="Enter Department Description"
                                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                            ></textarea>
                        </div>

                        <div className="button-group flex justify-end gap-2 mt-4">
                            <Button
                                variant="outline"
                                onClick={() => setOpen(false)}
                                className="border-2 border-gray-300 hover:bg-gray-100"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={UpdateDepartment}
                                className="bg-green-600 hover:bg-green-700 text-white"
                            >
                                Update Department
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

// Delete Department Dialog Box
export const DeleteDepartmentDialogBox = ({ DepartmentID, DepartmentName, icon, buttonClass }) => {
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const DeleteDepartment = () => {
        dispatch(HandleDeleteHRDepartments({
            apiroute: "DELETE",
            data: {
                departmentID: DepartmentID,
                action: "delete-department"
            }
        }))
        setOpen(false)
    }

    return (
        <div className="delete-department-dialog">
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                        {icon}
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[90vw] md:max-w-[400px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-red-800">Delete Department</DialogTitle>
                        <DialogDescription>This action cannot be undone</DialogDescription>
                    </DialogHeader>
                    <div className="delete-confirmation flex flex-col gap-6 py-4">
                        <div className="warning-message bg-red-50 border-2 border-red-200 rounded-lg p-4">
                            <p className="text-center text-gray-700 font-semibold">
                                Are you sure you want to delete <span className="text-red-700 font-bold">"{DepartmentName}"</span> department?
                            </p>
                            <p className="text-center text-sm text-gray-600 mt-2">
                                All employees will be unassigned from this department.
                            </p>
                        </div>

                        <div className="button-group flex justify-center gap-3">
                            <Button
                                variant="outline"
                                onClick={() => setOpen(false)}
                                className="border-2 border-gray-300 hover:bg-gray-100"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={DeleteDepartment}
                                className="bg-red-600 hover:bg-red-700 text-white"
                            >
                                Delete Department
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
