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
import { HandleDeleteHRLocation, HandlePatchHRLocation } from "../../../redux/Thunks/HRLocationPageThunk";
import { HandleGetHRStateByCountry } from "../../../redux/Thunks/HRStatePageThunk";
import { HandleGetHRCityByState } from "../../../redux/Thunks/HRCityPageThunk";
import { HandleGetHRPincodeBycity } from "../../../redux/Thunks/HRPincodePageThunk";


export const EditLocationDialogBox = ({ LocationID, icon, buttonClass }) => {

    const dispatch = useDispatch();

    const HRLocationState = useSelector((state) => state.HRLocationPageReducer);
    const countryState = useSelector(state => state.HRCountryPageReducer);
    const stateState = useSelector(state => state.HRStatePageReducer);
    const cityData = useSelector((state) => state.HRCityPageReducer)
    const PincodeData = useSelector((state) => state.HRPincodePageReducer)


    const locationData = HRLocationState.data?.find(c => c._id === LocationID);

    const [open, setOpen] = useState(false);

    const [formdata, setformdata] = useState({
        countryId: "",
        stateId: "",
        cityId: "",
        pincodeId: "",
        status: "active",
    });

    useEffect(() => {
        if (locationData) {
            setformdata({
                pincodeId: locationData.pincodeId?._id || "",
                cityId: locationData.cityId?._id || "",
                countryId: locationData.countryId?._id || "",
                stateId: locationData.stateId?._id || "",
                status: locationData.active ? "active" : "inactive",
            });
        }
    }, [locationData, LocationID]);


    const handleformchange = (e) => {
        const { name, value } = e.target

        if (name === "countryId") {
            setformdata(prev => ({
                ...prev,
                countryId: value,
                stateId: "",
                cityId: "",
                pincodeId: "",

            }))
            return
        }

        if (name === "stateId") {
            setformdata(prev => ({
                ...prev,
                stateId: value,
                cityId: "",
                pincodeId: "",

            }))
            return
        }

        if (name === "cityId") {
            setformdata(prev => ({
                ...prev,
                cityId: value,
                pincodeId: "",

            }))
            return
        }

        setformdata(prev => ({
            ...prev,
            [name]: value
        }))
    }


    const UpdateLocation = () => {
        dispatch(HandlePatchHRLocation({
            apiroute: `UPDATE.${LocationID}`,
            data: {
                pincodeId: formdata.pincodeId,
                cityId: formdata.cityId,
                stateId: formdata.stateId,
                countryId: formdata.countryId,
                status: formdata.status,
            }
        }));
        setOpen(false);
    };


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

    useEffect(() => {
        if (open && formdata.stateId) {
            dispatch(HandleGetHRCityByState({ apiroute: "GETCITYBYSTATE", query: { stateId: formdata.stateId } }));
        }
    }, [formdata.stateId, open])

    useEffect(() => {
        if (open && formdata.cityId) {
            dispatch(HandleGetHRPincodeBycity({ apiroute: "GETPINCODEBYCITY", query: { cityId: formdata.cityId } }));
        }
    }, [formdata.cityId, open])


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className={`transition-all duration-300 ${buttonClass}`}>
                    {icon}
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[90vw] md:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-green-800">Edit Location</DialogTitle>
                    <DialogDescription>Update Location information</DialogDescription>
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



                    <div>
                        <label className="font-semibold">
                            city <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="cityId"
                            value={formdata.cityId}
                            onChange={handleformchange}
                            disabled={!formdata.stateId}
                            className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                        >
                            <option value="">Select city</option>
                            {cityData?.cityBystate?.map(city => (
                                <option key={city._id} value={city._id}>
                                    {city.city}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="font-semibold">
                            pincode <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="pincodeId"
                            value={formdata.pincodeId}
                            onChange={handleformchange}
                            disabled={!formdata.cityId}
                            className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                        >
                            <option value="">Select pincode</option>
                            {PincodeData?.PincodeByCity?.map(pincode => (
                                <option key={pincode._id} value={pincode._id}>
                                    {pincode.pincode}
                                </option>
                            ))}
                        </select>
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
                            onClick={UpdateLocation}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            Update Location
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};


export const DeleteLocationDialogBox = ({ LocationID, icon, buttonClass }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);

    const DeleteLocation = () => {
        dispatch(HandleDeleteHRLocation({ apiroute: `DELETE.${LocationID}` }));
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
                            Are you sure you want to delete <span className="text-red-700 font-bold">Location?</span>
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
                            onClick={DeleteLocation}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete Location
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
