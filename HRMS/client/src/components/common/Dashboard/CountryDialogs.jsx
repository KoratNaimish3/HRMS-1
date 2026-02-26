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
import { HandleDeleteHRCountry, HandlePatchHRCountry } from "../../../redux/Thunks/HRCountryPageThunk.js"


export const EditCountryDialogBox = ({ CountryID, icon, buttonClass }) => {

    const dispatch = useDispatch()

    const HRCountryState = useSelector((state) => state.HRCountryPageReducer)
    const CountryData = HRCountryState.data?.find(country => country._id === CountryID)


    const [open, setOpen] = useState(false)

    const [formdata, setformdata] = useState({
        countryName: "",
        countryCode: "",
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
        if (CountryData) {
            setformdata({
                countryName: CountryData.countryName || "",
                countryCode: Number(CountryData.countryCode) || "",
                status: CountryData.active ? "active" : "inactive"
            })
        }
    }, [CountryData, CountryID])


    const UpdateCountry = () => {
        dispatch(HandlePatchHRCountry({
            apiroute: `UPDATE.${CountryID}`,
            data: formdata
        }))
        setOpen(false)
    }

    if (!CountryData) return null

    return (
        <div className="edit-country-dialog">
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                        {icon}
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-green-800">Edit Country</DialogTitle>
                        <DialogDescription>Update Country information</DialogDescription>
                    </DialogHeader>
                    <div className="edit-country-form flex flex-col gap-4 py-4">
                        <div className="form-group space-y-2">
                            <label htmlFor="departmentname" className="block text-sm font-semibold text-gray-700">
                                Country Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    name="countryName"
                                    value={formdata.countryName}
                                    onChange={handleformchange}
                                    placeholder="e.g. India"
                                    maxLength={50}
                                    className="w-full pl-10 pr-4 py-3 border-2 rounded-xl"
                                />

                            </div>
                            <div className="flex justify-between items-center">
                                <p className="text-xs text-gray-500">Enter a clear and descriptive name</p>
                                <span className="text-xs text-gray-400">{formdata.countryName.length}/50</span>
                            </div>
                        </div>

                        {/* country code Input */}
                        <div className="form-group space-y-2">
                            <label htmlFor="departmentdescription" className="block text-sm font-semibold text-gray-700">
                                Country Code <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute top-3 left-3 pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                                    </svg>
                                </div>
                                <input
                                    type="number"
                                    name="countryCode"
                                    value={formdata.countryCode}
                                    onChange={handleformchange}
                                    placeholder="e.g. IN / 91"
                                    maxLength={10}
                                    className="w-full pl-10 pr-4 py-3 border-2 rounded-xl"
                                />

                            </div>
                        </div>

                        {/* country status input*/}
                        <div className="form-group space-y-2">
                            <label htmlFor="departmentdescription" className="block text-sm font-semibold text-gray-700">
                                Country Status <span className="text-red-500">*</span>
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
                                onClick={UpdateCountry}
                                className="bg-green-600 hover:bg-green-700 text-white"
                            >
                                Update Country
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export const DeleteCountryDialogBox = ({ CountryID, CountryName, icon, buttonClass }) => {

    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)

    const DeleteCountry = () => {
        dispatch(HandleDeleteHRCountry({ apiroute: `DELETE.${CountryID}` }))
        setOpen(false)
    }

    return (
        <div className="delete-country-dialog">
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                        {icon}
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[90vw] md:max-w-[400px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-red-800">Delete Contry</DialogTitle>
                        <DialogDescription>This action cannot be undone</DialogDescription>
                    </DialogHeader>
                    <div className="delete-confirmation flex flex-col gap-6 py-4">
                        <div className="warning-message bg-red-50 border-2 border-red-200 rounded-lg p-4">
                            <p className="text-center text-gray-700 font-semibold">
                                Are you sure you want to delete <span className="text-red-700 font-bold">"{CountryName}"</span> Country?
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
                                onClick={DeleteCountry}
                                className="bg-red-600 hover:bg-red-700 text-white"
                            >
                                Delete Country
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
