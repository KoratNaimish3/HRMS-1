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
    HandleDeleteHRState,
    HandlePatchHRState
} from "../../../redux/Thunks/HRStatePageThunk.js"


export const EditStateDialogBox = ({ stateID, icon, buttonClass }) => {

    
    const dispatch = useDispatch()
    const HRStateState = useSelector((state) => state.HRStatePageReducer)
    const CountryData = useSelector((state) => state.HRCountryPageReducer)


    const StateData = HRStateState.data?.find(
        state => state._id === stateID
    )

    const [open, setOpen] = useState(false)

    const [formdata, setformdata] = useState({
        stateName: "",
        stateCode: "",
        countryId: "",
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
        if (StateData) {
            setformdata({
                stateName: StateData.stateName || "",
                stateCode: Number(StateData.stateCode) || "",
                countryId:  StateData.countryId._id,
                status: StateData.active ? "active" : "inactive"
            })
        }
    }, [StateData, stateID])

    const UpdateState = () => {
        dispatch(HandlePatchHRState({
            apiroute: `UPDATE.${stateID}`,
            data: formdata
        }))
        setOpen(false)
    }

    if (!StateData) return null

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-blue-800">
                        Edit State
                    </DialogTitle>
                    <DialogDescription>
                        Update State information
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4">

                     <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select name="countryId"  value={formdata.countryId} onChange={handleformchange}  className="w-full px-4 py-3 border-2 rounded-xl">
                                <option value="">Select Country</option>
                                {CountryData?.data?.map((country)=>(
                                    <option value={country._id}>{country.countryName}</option>
                                ))}
                            </select>
                        </div>

                    {/* State Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">
                            State Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="stateName"
                            value={formdata.stateName}
                            onChange={handleformchange}
                            placeholder="e.g. Gujarat"
                            className="w-full px-4 py-3 border-2 rounded-xl"
                        />
                    </div>

                    {/* State Code */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">
                            State Code
                        </label>
                        <input
                            type="number"
                            name="stateCode"
                            value={formdata.stateCode}
                            onChange={handleformchange}
                            placeholder="e.g. GJ"
                            maxLength={10}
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
                            onClick={UpdateState}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            Update State
                        </Button>
                    </div>

                </div>
            </DialogContent>
        </Dialog>
    )
}

/* ===================== DELETE STATE ===================== */

export const DeleteStateDialogBox = ({ stateID, stateName, icon, buttonClass }) => {

    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const DeleteState = () => {
        dispatch(
            HandleDeleteHRState({ apiroute: `DELETE.${stateID}` })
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
                        Delete State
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
                                "{stateName}"
                            </span>{" "}
                            state?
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
                            onClick={DeleteState}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete State
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
