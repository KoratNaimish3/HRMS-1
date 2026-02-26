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
import { HandleDeleteHRUserType, HandlePatchHRUserType } from "../../../redux/Thunks/HRUserTypeThunk.js"



export const EditUserTypeDialogBox = ({ userTypeID, icon, buttonClass }) => {

    const dispatch = useDispatch()

    const HRUserTypeState = useSelector((state) => state.HRUserTypePageReducer)
    const UserTypeData = HRUserTypeState.data?.find(
        (type) => type._id === userTypeID
    )

    const [open, setOpen] = useState(false)

    const [formdata, setformdata] = useState({
        name: "",
        slug:"",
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
        if (UserTypeData) {
            setformdata({
                name: UserTypeData.name || "",
                slug:UserTypeData.slug  || "",
                status: UserTypeData.active ? "active" : "inactive"
            })
        }
    }, [UserTypeData, userTypeID])

    const UpdateUserType = () => {
        dispatch(
            HandlePatchHRUserType({
                apiroute: `UPDATE.${userTypeID}`,
                data: formdata
            })
        )
        setOpen(false)
    }

    if (!UserTypeData) return null

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger >
                <Button
                    variant="outline"
                    size="sm"
                    className={`transition-all duration-300 ${buttonClass}`}
                >
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-green-800">
                        Edit User Type
                    </DialogTitle>
                    <DialogDescription>
                        Update User Type information
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4">

                    {/* Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            User Type Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formdata.name}
                            onChange={handleformchange}
                            placeholder="e.g. Employee / HR / Admin"
                            maxLength={30}
                            className="w-full px-4 py-3 border-2 rounded-xl"
                        />
                    </div>

                     {/* Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            User Type Slug <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="slug"
                            value={formdata.slug}
                            // onChange={handleformchange}
                            // placeholder="e.g. Employee / HR / Admin"
                            // maxLength={30}
                            className="w-full px-4 py-3 border-2 rounded-xl"
                            readOnly
                        />
                    </div>

                    {/* Status */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Status <span className="text-red-500">*</span>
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
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={UpdateUserType}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            Update User Type
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export const DeleteUserTypeDialogBox = ({
    userTypeID,
    name,
    icon,
    buttonClass
}) => {

    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const DeleteUserType = () => {
        dispatch(
            HandleDeleteHRUserType({
                apiroute: `DELETE.${userTypeID}`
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
                        Delete User Type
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
                                "{name}"
                            </span>{" "}
                            User Type?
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
                            onClick={DeleteUserType}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete User Type
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
