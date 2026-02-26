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
import { HandleDeleteHRIdProofType, HandlePatchHRIdProofType } from "../../../redux/Thunks/HRIdProofType"


export const EditIdProofTypeDialogBox = ({ idProofTypeID, icon, buttonClass }) => {

    const dispatch = useDispatch()

    const HRIDTypeState = useSelector(
        (state) => state.HRIdProofTypePageReducer
    )

    const IDTypeData = HRIDTypeState.data?.find(
        item => item._id === idProofTypeID
    )

    const [open, setOpen] = useState(false)

    const [formdata, setformdata] = useState({
        IdProofType: "",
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
        if (IDTypeData) {
            setformdata({
                IdProofType: IDTypeData.IdProofType || "",
                status: IDTypeData.active ? "active" : "inactive"
            })
        }
    }, [IDTypeData, idProofTypeID])

    const UpdateIDType = () => {
        dispatch(
            HandlePatchHRIdProofType({
                apiroute: `UPDATE.${idProofTypeID}`,
                data: formdata
            })
        )
        setOpen(false)
    }

    if (!IDTypeData) return null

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

            <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-green-800">
                        Edit ID Proof Type
                    </DialogTitle>
                    <DialogDescription>
                        Update ID Proof Type information
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4">

                    {/* ID Type Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">
                            ID Proof Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="IdProofType"
                            value={formdata.IdProofType}
                            onChange={handleformchange}
                            placeholder="e.g. Aadhaar Card"
                            className="w-full px-4 py-3 border-2 rounded-xl"
                        />
                    </div>

                    {/* Status */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">
                            Status <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="status"
                            value={formdata.status}
                            onChange={handleformchange}
                            className="w-full px-4 py-3 border-2 rounded-xl"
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
                            onClick={UpdateIDType}
                            className="bg-green-600 text-white"
                        >
                            Update ID Type
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
export const DeleteIdProofTypeDialogBox = ({
    idProofTypeID,
    IdProofType,
    icon,
    buttonClass
}) => {

    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const DeleteIDType = () => {
        dispatch(
            HandleDeleteHRIdProofType({
                apiroute: `DELETE.${idProofTypeID}`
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

            <DialogContent className="max-w-[400px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-red-800">
                        Delete ID Proof Type
                    </DialogTitle>
                    <DialogDescription>
                        This action cannot be undone
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-6 py-4">
                    <p className="text-center font-semibold">
                        Are you sure you want to delete
                        <span className="text-red-700 font-bold">
                            {" "}“{IdProofType}”
                        </span>?
                    </p>

                    <div className="flex justify-center gap-3">
                        <Button
                            variant="outline"
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={DeleteIDType}
                            className="bg-red-600 text-white"
                        >
                            Delete
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
