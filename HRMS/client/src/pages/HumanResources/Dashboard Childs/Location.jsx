import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo, useState } from "react";
import { CreateCityDialogBox, CreateLocationDialogBox } from "../../../components/common/Dashboard/dialogboxes";
import { Loading } from "../../../components/common/loading.jsx";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useOutletContext } from "react-router-dom";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, MapPin } from "lucide-react";
import { HandleGetHRcity, HandleGetHRCityByState } from "../../../redux/Thunks/HRCityPageThunk.js";
import { useToast } from "../../../hooks/use-toast.js"
import { HandleGetHRStateByCountry } from "../../../redux/Thunks/HRStatePageThunk.js";
import { HandleGetHRCountry } from "../../../redux/Thunks/HRCountryPageThunk.js";
import { HandleGetHRLocation } from "../../../redux/Thunks/HRLocationPageThunk.js";
import { LocationTable } from "../../../components/common/Dashboard/LocationTable.jsx";
import { HandleGetHRPincodeBycity } from "../../../redux/Thunks/HRPincodePageThunk.js";


export const LocationPage = () => {
    const { themeColor = "blue" } = useOutletContext() || {};
    const dispatch = useDispatch();
    const { toast } = useToast();

    const HRLocationState = useSelector((state) => state.HRLocationPageReducer);
    const HRState = useSelector((state) => state.HRStatePageReducer);
    const HRCountryState = useSelector((state) => state.HRCountryPageReducer);
    const HRPincodeState = useSelector((state) => state.HRPincodePageReducer);
    const HRCityState = useSelector((state) => state.HRCityPageReducer);


    const [globalFilter, setGlobalFilter] = useState("");
    const [statefilter, setStatefilter] = useState("")
    const [countryFilter, setCountryFilter] = useState("")
    const [cityFilter, setCityFilter] = useState("")
    const [pincodeFilter, setPincodeFilter] = useState("")

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");

    const themeStyles = {
        red: {
            input: "border-red-600 focus:ring-red-600 focus:border-red-600",
            button: "border-red-600 text-red-600 hover:bg-red-600",
        },
        orange: {
            input: "border-orange-600 focus:ring-orange-600 focus:border-orange-600",
            button: "border-orange-600 text-orange-600 hover:bg-orange-600",
        },
        yellow: {
            input: "border-yellow-600 focus:ring-yellow-600 focus:border-yellow-600",
            button: "border-yellow-600 text-yellow-600 hover:bg-yellow-600",
        },
        green: {
            input: "border-green-600 focus:ring-green-600 focus:border-green-600",
            button: "border-green-600 text-green-600 hover:bg-green-600",
        },
        blue: {
            input: "border-blue-700 focus:ring-blue-700 focus:border-blue-700",
            button: "border-blue-700 text-blue-700 hover:bg-blue-700",
        },
        indigo: {
            input: "border-indigo-600 focus:ring-indigo-600 focus:border-indigo-600",
            button: "border-indigo-600 text-indigo-600 hover:bg-indigo-600",
        },
        violet: {
            input: "border-violet-600 focus:ring-violet-600 focus:border-violet-600",
            button: "border-violet-600 text-violet-600 hover:bg-violet-600",
        },
    }

    const currentTheme = themeStyles[themeColor] || themeStyles.blue


    const filteredStates = useMemo(() => {
        setStatefilter("")
        setCityFilter("")
        setPincodeFilter("")

        if (!countryFilter || !Array.isArray(HRState?.stateByCountry)) return [];

        return HRState?.stateByCountry?.filter(
            (s) => s.countryId?._id?.toString() === countryFilter.toString()
        );

    }, [countryFilter, HRState.stateByCountry]);


    const filteredCities = useMemo(() => {
        setCityFilter("")
        setPincodeFilter("")

        if (!statefilter || !Array.isArray(HRCityState?.cityBystate)) return [];

        return HRCityState?.cityBystate.filter(
            (s) => s.stateId?._id?.toString() === statefilter.toString()
        );
    }, [statefilter, HRCityState.cityBystate]);



    const filteredPincodes = useMemo(() => {
        setPincodeFilter("")

        if (!cityFilter || !Array.isArray(HRPincodeState?.PincodeByCity)) return [];

        return HRPincodeState?.PincodeByCity.filter(
            (s) => s.cityId?._id?.toString() === cityFilter.toString()
        );
    }, [cityFilter, HRPincodeState.PincodeByCity]);


    const handleSortChange = (field) => {

        if (field === sortBy) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))
        }
        else {
            setSortBy(field)
            setSortOrder("asc")
        }

    }

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    useEffect(() => {
        if (HRLocationState.fetchData) {
            dispatch(HandleGetHRLocation({ apiroute: "GETALL" }));
        }
    }, [HRLocationState.fetchData, dispatch]);


    useEffect(() => {
        dispatch(
            HandleGetHRLocation({
                apiroute: "GETALL",
                query: {
                    page,
                    limit,
                    search: globalFilter,
                    countryId: countryFilter,
                    stateId: statefilter,
                    cityId: cityFilter,
                    pincodeId: pincodeFilter,
                    sortBy,
                    sortOrder,
                },
            })
        );
    }, [page, globalFilter, countryFilter, statefilter, cityFilter, pincodeFilter, sortBy, sortOrder]);


    useEffect(() => {
        if (countryFilter) {
            dispatch(HandleGetHRStateByCountry({ apiroute: "GETBYCOUNTRY", query: { countryId: countryFilter } }));
        }
    }, [countryFilter])

    useEffect(() => {
        if (statefilter) {
            dispatch(HandleGetHRCityByState({ apiroute: "GETCITYBYSTATE", query: { stateId: statefilter } }));
        }
    }, [statefilter])

    useEffect(() => {
        if (cityFilter) {
            dispatch(HandleGetHRPincodeBycity({ apiroute: "GETPINCODEBYCITY", query: { cityId: cityFilter } }));
        }
    }, [cityFilter])


    useEffect(() => {
        dispatch(HandleGetHRCountry({ apiroute: "GETALL" }));
    }, [dispatch]);



    useEffect(() => {
        if (HRLocationState.success.status) {
            toast({
                title: "Success",
                description: HRLocationState.success.message,
                className: "border border-blue-500 bg-blue-50 text-blue-800",
            });
        }

        if (HRLocationState.error.status) {
            toast({
                variant: "destructive",
                title: "Error",
                description: HRLocationState.error.message,
            });
        }
    }, [
        HRLocationState.success.status,
        HRLocationState.error.status
    ]);


    const getCountryDisplayName = () => {
        if (!countryFilter) return "All Countries"
        const country = HRCountryState?.data?.find(c => c._id === countryFilter)
        return country?.countryName || "All Countries"
    }

    const getStateDisplayName = () => {
        if (!statefilter) return "All States"
        const state = filteredStates?.find(s => s._id === statefilter)
        return state?.stateName || "All States"
    }

    const getCityDisplayName = () => {
        if (!cityFilter) return "All Cities"
        const city = filteredCities?.find(c => c._id === cityFilter)
        return city?.city || "All Cities"
    }

    const getPincodeDisplayName = () => {
        if (!pincodeFilter) return "All Pincodes"
        const pincode = filteredPincodes?.find(p => p._id === pincodeFilter)
        return pincode?.pincode || "All Pincodes"
    }

    const headerColorClasses = {
        red: "text-red-600 bg-red-500/10",
        orange: "text-orange-600 bg-orange-500/10",
        yellow: "text-yellow-600 bg-yellow-500/10",
        green: "text-green-600 bg-green-500/10",
        blue: "text-blue-600 bg-blue-500/10",
        indigo: "text-indigo-600 bg-indigo-500/10",
        violet: "text-violet-600 bg-violet-500/10",
    }
    const selectedHeaderColor = headerColorClasses[themeColor] || headerColorClasses.blue
    const [headerTextColor, headerBgColor] = selectedHeaderColor.split(" ")

    return (
        <div className="location-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">

            {/* Header */}
            <div className="departments-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <MapPin className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Location</h1>
                </div>

                <CreateLocationDialogBox themeColor={themeColor} />
            </div>

            {/* Search and Filters */}
            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="Search by City Name, State or Country..."
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className={`border-2 ${currentTheme.input} focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none focus:outline-none`}
                    />
                </div>

                <div className="filters-container flex gap-2 min-[250px]:flex-wrap md:flex-nowrap">
                    {/* Country Filter */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className={`border-2 ${currentTheme.button} hover:text-white min-[250px]:text-xs sm:text-sm`}>
                                {getCountryDisplayName()}
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Filter by Country</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setCountryFilter("")}>
                                All Countries
                            </DropdownMenuItem>
                            {HRCountryState?.data?.map((country) => (
                                <DropdownMenuItem key={country._id} onClick={() => setCountryFilter(country._id)}>
                                    {country.countryName}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* State Filter */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild disabled={!countryFilter}>
                            <Button variant="outline" className={`border-2 ${currentTheme.button} hover:text-white min-[250px]:text-xs sm:text-sm`}>
                                {getStateDisplayName()}
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Filter by State</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setStatefilter("")}>
                                All States
                            </DropdownMenuItem>
                            {filteredStates?.map((s) => (
                                <DropdownMenuItem key={s._id} onClick={() => setStatefilter(s._id)}>
                                    {s.stateName}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* City Filter */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild disabled={!statefilter}>
                            <Button variant="outline" className={`border-2 ${currentTheme.button} hover:text-white min-[250px]:text-xs sm:text-sm`}>
                                {getCityDisplayName()}
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Filter by City</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setCityFilter("")}>
                                All Cities
                            </DropdownMenuItem>
                            {filteredCities?.map((c) => (
                                <DropdownMenuItem key={c._id} onClick={() => setCityFilter(c._id)}>
                                    {c.city}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Pincode Filter */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild disabled={!cityFilter}>
                            <Button variant="outline" className={`border-2 ${currentTheme.button} hover:text-white min-[250px]:text-xs sm:text-sm`}>
                                {getPincodeDisplayName()}
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Filter by Pincode</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setPincodeFilter("")}>
                                All Pincodes
                            </DropdownMenuItem>
                            {filteredPincodes?.map((p) => (
                                <DropdownMenuItem key={p._id} onClick={() => setPincodeFilter(p._id)}>
                                    {p.pincode}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {(globalFilter || countryFilter || statefilter || cityFilter || pincodeFilter) && (
                        <Button
                            variant="outline"
                            onClick={() => {
                                setGlobalFilter("")
                                setCountryFilter("")
                                setStatefilter("")
                                setCityFilter("")
                                setPincodeFilter("")
                            }}
                            className="border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white min-[250px]:text-xs sm:text-sm"
                        >
                            Clear Filters
                        </Button>
                    )}
                </div>
            </div>

            <div className="departments-data overflow-auto md:pe-5">
                <LocationTable
                    data={HRLocationState.data}
                    pagination={HRLocationState.pagination}
                    onPageChange={handlePageChange}
                    onSortChange={handleSortChange}
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    themeColor={themeColor}
                />
            </div>

        </div>
    );
};
