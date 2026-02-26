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
import { HandleDeleteHRTimezone, HandlePatchHRTimezone } from "../../../redux/Thunks/HRTimezonePageThunk.js"


export const EditTimezoneDialogBox = ({ timezoneID, icon, buttonClass }) => {

    const dispatch = useDispatch()

    const HRTimezoneState = useSelector((state) => state.HRTimezonePageReducer)
    const TimezoneData = HRTimezoneState.data?.find(timezone => timezone._id === timezoneID)

    const [open, setOpen] = useState(false)

    const [formdata, setformdata] = useState({
        timezoneTitle: "",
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
        if (TimezoneData) {
            setformdata({
                timezoneTitle: TimezoneData.timeZoneMasterTitle || "",
                status: TimezoneData.active ? "active" : "inactive"
            })
        }
    }, [TimezoneData, timezoneID])


    const UpdateTimezone = () => {
        dispatch(HandlePatchHRTimezone({
            apiroute: `UPDATE.${timezoneID}`,
            data: formdata
        }))
        setOpen(false)
    }

    if (!TimezoneData) return null

    return (
        <div className="edit-timeZone-dialog">
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                        {icon}
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-green-800">Edit TimeZone</DialogTitle>
                        <DialogDescription>Update TimeZone information</DialogDescription>
                    </DialogHeader>
                    <div className="edit-timeZone-form flex flex-col gap-4 py-4">
                        <div className="form-group space-y-2">
                            <label htmlFor="departmentname" className="block text-sm font-semibold text-gray-700">
                                TimeZone Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    name="timezoneTitle"
                                    value={formdata.timezoneTitle}
                                    onChange={handleformchange}
                                    placeholder="e.g. India"
                                    maxLength={50}
                                    className="w-full pl-10 pr-4 py-3 border-2 rounded-xl"
                                />

                            </div>
        
                        </div>

    

                        <div className="form-group space-y-2">
                            <label htmlFor="departmentdescription" className="block text-sm font-semibold text-gray-700">
                                Timezone Status <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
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
                                onClick={UpdateTimezone}
                                className="bg-green-600 hover:bg-green-700 text-white"
                            >
                                Update Timezone
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export const DeleteTimezoneDialogBox = ({ timezoneID, timeZoneMasterTitle, icon, buttonClass }) => {

    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const DeleteTimezone = () => {
        dispatch(HandleDeleteHRTimezone({ apiroute: `DELETE.${timezoneID}` }))
        setOpen(false)
    }

    return (
        <div className="delete-Timezone-dialog">
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                        {icon}
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[90vw] md:max-w-[400px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-red-800">Delete Timezone</DialogTitle>
                        <DialogDescription>This action cannot be undone</DialogDescription>
                    </DialogHeader>
                    <div className="delete-confirmation flex flex-col gap-6 py-4">
                        <div className="warning-message bg-red-50 border-2 border-red-200 rounded-lg p-4">
                            <p className="text-center text-gray-700 font-semibold">
                                Are you sure you want to delete <span className="text-red-700 font-bold">"{timeZoneMasterTitle}"</span> Timezone?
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
                                onClick={DeleteTimezone}
                                className="bg-red-600 hover:bg-red-700 text-white"
                            >
                                Delete Timezone
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
