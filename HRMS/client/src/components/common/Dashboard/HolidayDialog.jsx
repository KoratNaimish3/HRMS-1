import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { HandleDeleteHRHoliday, HandlePatchHRHoliday } from "../../../redux/Thunks/HRHolidayPageThunk";
import { HandleGetHRStateByCountry } from "../../../redux/Thunks/HRStatePageThunk";

export const EditHolidayDialogBox = ({ holidayID, icon, buttonClass }) => {

    const dispatch = useDispatch();

    const HRLocationState = useSelector((state) => state.HRLocationPageReducer);

    const holidayState = useSelector(state => state.HRHolidayPageReducer);
    const countryState = useSelector(state => state.HRCountryPageReducer);
    const stateState = useSelector(state => state.HRStatePageReducer);

    const holidayData = holidayState.data?.find(h => h._id === holidayID);

    const [open, setOpen] = useState(false);
    const [formdata, setformdata] = useState({
        countryId: "",
        stateId: "",
        holidayName: "",
        date: "",
        status: "active",
    });

    const uniqueCountries = [];

    console.log("ddd" , HRLocationState)

    HRLocationState?.data?.forEach(item => {
        if (!item.countryId) return;

        const alreadyExist = uniqueCountries.find(
            c => c._id === item.countryId._id
        );

        if (!alreadyExist) {
            uniqueCountries.push(item.countryId);
        }
    });

    useEffect(() => {
        if (holidayData) {
            setformdata({
                countryId: holidayData?.countryId?._id || "",
                stateId: holidayData.stateId?._id || "",
                holidayName: holidayData.holidayName || "",
                date: holidayData.date ? holidayData.date.slice(0, 10) : "", // yyyy-mm-dd
                status: holidayData.active ? "active" : "inactive",
            });
        }
    }, [holidayData]);

    const handleformchange = (e) => {
        const { name, value } = e.target;

        if (name === "countryId") {
            setformdata(prev => ({
                ...prev,
                countryId: value,
                stateId: "",
            }));
            return;
        }

        setformdata(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const UpdateHoliday = () => {
        dispatch(HandlePatchHRHoliday({
            apiroute: `UPDATE.${holidayID}`,
            data: {
                holidayName: formdata.holidayName,
                date: formdata.date,
                stateId: formdata.stateId,
                countryId: formdata.countryId,
                status: formdata.status,
            }
        }));
        setOpen(false);
    };

    if (!holidayData) return null;

    const filteredStates = HRLocationState?.data?.filter(
        (state) => state.countryId?._id === formdata.countryId
    )

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-blue-800">Edit Holiday</DialogTitle>
                    <DialogDescription>Update holiday information</DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4">
                    {/* Country */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Country <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="countryId"
                            value={formdata.countryId}
                            onChange={handleformchange}
                            className="w-full px-4 py-3 border-2 rounded-xl"
                        >
                            <option value="">Select Country</option>
                            {uniqueCountries.map((country) => (
                                <option key={country._id} value={country._id}>
                                    {country.countryName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* State */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            State <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="stateId"
                            value={formdata.stateId}
                            onChange={handleformchange}
                            disabled={!formdata.countryId}
                            className="w-full px-4 py-3 border-2 rounded-xl"
                        >
                            <option value="">Select State</option>
                            {filteredStates?.map((state) => (
                                <option key={state.stateId?._id} value={state.stateId?._id}>
                                    {state?.stateId?.stateName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Holiday Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Holiday Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="holidayName"
                            value={formdata.holidayName}
                            onChange={handleformchange}
                            placeholder="e.g. Republic Day"
                            maxLength={50}
                            className="w-full px-4 py-3 border-2 rounded-xl"
                        />
                    </div>

                    {/* Date */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            Date <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="date"
                            name="date"
                            value={formdata.date}
                            onChange={handleformchange}
                            className="w-full px-4 py-3 border-2 rounded-xl"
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

                    <div className="flex justify-end gap-2 mt-4">
                        <Button
                            variant="outline"
                            onClick={() => setOpen(false)}
                            className="border-2 border-gray-300 hover:bg-gray-100"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={UpdateHoliday}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            Update Holiday
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};



export const DeleteHolidayDialogBox = ({ holidayID, holidayName, icon, buttonClass }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);

    const DeleteHoliday = () => {
        dispatch(HandleDeleteHRHoliday({ apiroute: `DELETE.${holidayID}` }));
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                    {icon}
                </Button>
            </DialogTrigger>

            <DialogContent className="max-w-[90vw] md:max-w-[400px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-red-800">Delete Holiday</DialogTitle>
                    <DialogDescription>This action cannot be undone</DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-6 py-4">
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                        <p className="text-center text-gray-700 font-semibold">
                            Are you sure you want to delete <span className="text-red-700 font-bold">"{holidayName}"</span> holiday?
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
                            onClick={DeleteHoliday}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete Holiday
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
