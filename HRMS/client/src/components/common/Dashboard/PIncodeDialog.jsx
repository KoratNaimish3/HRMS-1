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
import {
    HandlePatchHRpincode,
    HandleDeleteHRpincode
} from "../../../redux/Thunks/HRPincodePageThunk";
import { HandleGetHRStateByCountry } from "../../../redux/Thunks/HRStatePageThunk";
import { HandleGetHRCityByState } from "../../../redux/Thunks/HRCityPageThunk";


export const EditPincodeDialogBox = ({ pincodeID, icon, buttonClass }) => {

    const dispatch = useDispatch();

    const PincodeState = useSelector(state => state.HRPincodePageReducer);
    const CountryData = useSelector(state => state.HRCountryPageReducer);
    const StateData = useSelector(state => state.HRStatePageReducer);
    const CityData = useSelector(state => state.HRCityPageReducer);

    const pincodeData = PincodeState.data?.find(p => p._id === pincodeID);

    const [open, setOpen] = useState(false);

    const [formdata, setformdata] = useState({
        countryId: "",
        stateId: "",
        cityId: "",
        pincode: "",
        status: "active",
    });

    useEffect(() => {
        if (pincodeData) {
            setformdata({
                countryId: pincodeData?.countryId?._id || "",
                stateId: pincodeData?.stateId?._id || "",
                cityId: pincodeData?.cityId?._id || "",
                pincode: pincodeData.pincode || "",
                status: pincodeData.active ? "active" : "inactive",
            });
        }
    }, [pincodeData]);


    const handleformchange = (e) => {
        const { name, value } = e.target;

        if (name === "countryId") {
            setformdata(prev => ({
                ...prev,
                countryId: value,
                stateId: "",
                cityId: "",
            }));
            return;
        }

        if (name === "pincode") {
            const onlyDigits = value.replace(/\D/g, "");
            if (onlyDigits.length > 6) return;

            setformdata(prev => ({
                ...prev,
                [name]: onlyDigits
            }));
            return;
        }

        if (name === "stateId") {
            setformdata(prev => ({
                ...prev,
                stateId: value,
                cityId: "",
            }));
            return;
        }

        setformdata(prev => ({ ...prev, [name]: value }));
    };

    const UpdatePincode = () => {
        dispatch(
            HandlePatchHRpincode({
                apiroute: `UPDATE.${pincodeID}`,
                data: {
                    pincode: formdata.pincode,
                    cityId: formdata.cityId,
                    status: formdata.status,
                    stateId: formdata.stateId,
                    countryId: formdata.countryId,
                },
            })
        );
        setOpen(false);
    };

    if (!pincodeData) return null;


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
            dispatch(
                HandleGetHRCityByState({
                    apiroute: "GETCITYBYSTATE",
                    query: { stateId: formdata.stateId },
                })
            );
        }
    }, [formdata.stateId, open])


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

            <DialogContent className="max-w-[95vw] md:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-blue-800">
                        Edit Pincode
                    </DialogTitle>
                    <DialogDescription>
                        Update pincode information
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4">

                    {/* Country */}
                    <div>
                        <label className="font-semibold">
                            Country <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="countryId"
                            value={formdata.countryId}
                            onChange={handleformchange}
                            className="w-full border-2 px-4 py-2 rounded-lg"
                        >
                            <option value="">Select Country</option>
                            {CountryData.data?.map(country => (
                                <option key={country._id} value={country._id}>
                                    {country.countryName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* State */}
                    <div>
                        <label className="font-semibold">
                            State <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="stateId"
                            value={formdata.stateId}
                            onChange={handleformchange}
                            disabled={!formdata.countryId}
                            className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                        >
                            <option value="">Select State</option>
                            {StateData?.stateByCountry?.map(state => (
                                <option key={state._id} value={state._id}>
                                    {state.stateName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* City */}
                    <div>
                        <label className="font-semibold">
                            City <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="cityId"
                            value={formdata.cityId}
                            onChange={handleformchange}
                            disabled={!formdata.stateId}
                            className="w-full border-2 px-4 py-2 rounded-lg disabled:bg-gray-100"
                        >
                            <option value="">Select City</option>
                            {CityData?.cityBystate?.map(city => (
                                <option key={city._id} value={city._id}>
                                    {city.city}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Pincode */}
                    <div>
                        <label className="font-semibold">
                            Pincode <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            name="pincode"
                            value={formdata.pincode}
                            onChange={handleformchange}
                            maxLength={6}
                            className="w-full border-2 px-4 py-2 rounded-lg"
                        />
                    </div>

                    {/* Status */}
                    <div>
                        <label className="font-semibold">Status</label>
                        <select
                            name="status"
                            value={formdata.status}
                            onChange={handleformchange}
                            className="w-full border-2 px-4 py-2 rounded-lg"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    <div className="flex gap-3 mt-4">
                        <Button
                            variant="outline"
                            onClick={() => setOpen(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={UpdatePincode}
                            className="flex-1 bg-blue-700 text-white"
                        >
                            Update Pincode
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};


export const DeletePincodeDialogBox = ({ pincodeID, pincode, icon, buttonClass }) => {

    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);

    const DeletePincode = () => {
        dispatch(
            HandleDeleteHRpincode({
                apiroute: `DELETE.${pincodeID}`
            })
        );
        setOpen(false);
    };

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
                        Delete Pincode
                    </DialogTitle>
                    <DialogDescription>
                        This action cannot be undone
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-6 py-4">
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                        <p className="text-center font-semibold">
                            Are you sure you want to delete
                            <span className="text-red-700 font-bold">
                                {" "} {pincode}
                            </span> ?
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
                            onClick={DeletePincode}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete Pincode
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
