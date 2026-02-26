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
import { HandleDeleteHRcity, HandlePatchHRcity } from "../../../redux/Thunks/HRCityPageThunk.js";
import { HandleGetHRStateByCountry } from "../../../redux/Thunks/HRStatePageThunk.js";

export const EditCityDialogBox = ({ cityID, icon, buttonClass }) => {

    const dispatch = useDispatch();

    const cityState = useSelector(state => state.HRCityPageReducer);
    const countryState = useSelector(state => state.HRCountryPageReducer);
    const stateState = useSelector(state => state.HRStatePageReducer);

    const cityData = cityState.data?.find(c => c._id === cityID);

    const [open, setOpen] = useState(false);

    const [formdata, setformdata] = useState({
        countryId: "",
        stateId: "",
        city: "",
        status: "active",
    });

    useEffect(() => {
        if (cityData) {
            setformdata({
                countryId: cityData.countryId?._id || "",
                stateId: cityData.stateId?._id || "",
                city: cityData.city || "",
                status: cityData.active ? "active" : "inactive",
            });
        }
    }, [cityData]);

    const handleformchange = (e) => {
        const { name, value } = e.target

        if (name === "countryId") {
            setformdata(prev => ({
                ...prev,
                countryId: value,
                stateId: "",
            }))
            return
        }

        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }


    const UpdateCity = () => {
        dispatch(HandlePatchHRcity({
            apiroute: `UPDATE.${cityID}`,
            data: {
                city: formdata.city,
                stateId: formdata.stateId,
                countryId: formdata.countryId,
                status: formdata.status,
            }
        }));
        setOpen(false);
    };

    if (!cityData) return null;


    useEffect(() => {
        if (open && formdata.countryId) {
            dispatch(
                HandleGetHRStateByCountry({
                    apiroute: "GETBYCOUNTRY",
                    query: { countryId: formdata.countryId },
                })
            );
        }
    }, [formdata.countryId, open])


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                    {icon}
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-green-800">Edit City</DialogTitle>
                    <DialogDescription>Update City information</DialogDescription>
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
                            {countryState.data?.map(country => (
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
                            className="w-full px-4 py-3 border-2 rounded-xl"
                            disabled={!formdata.countryId}
                        >
                            <option value="">Select State</option>
                            {stateState?.stateByCountry?.map(state => (
                                <option key={state._id} value={state._id}>
                                    {state.stateName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* City Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            City Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="city"
                            value={formdata.city}
                            onChange={handleformchange}
                            placeholder="e.g. Mumbai"
                            maxLength={50}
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
                            onClick={UpdateCity}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            Update City
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};




export const DeleteCityDialogBox = ({ cityID, cityName, icon, buttonClass }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);

    const DeleteCity = () => {
        dispatch(HandleDeleteHRcity({ apiroute: `DELETE.${cityID}` }));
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
                    <DialogTitle className="text-2xl font-bold text-red-800">Delete City</DialogTitle>
                    <DialogDescription>This action cannot be undone</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-6 py-4">
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                        <p className="text-center text-gray-700 font-semibold">
                            Are you sure you want to delete <span className="text-red-700 font-bold">"{cityName}"</span> city?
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
                            onClick={DeleteCity}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete City
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
