import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom"
import { CreatePincodeDialogBox } from "../../../components/common/Dashboard/dialogboxes.jsx";
import { Loading } from "../../../components/common/loading.jsx";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, ChevronDown } from "lucide-react";
import { HandleGetHRpincode } from "../../../redux/Thunks/HRPincodePageThunk.js";
import { PincodeTable } from "../../../components/common/Dashboard/PincodeTable.jsx";
import { useToast } from "../../../hooks/use-toast.js"
import { clearToast } from "../../../redux/Slices/HRPincodePageSlice.js";
import { HandleGetHRcity, HandleGetHRCityByState } from "../../../redux/Thunks/HRCityPageThunk.js";
import { HandleGetHRState, HandleGetHRStateByCountry } from "../../../redux/Thunks/HRStatePageThunk.js";
import { HandleGetHRCountry } from "../../../redux/Thunks/HRCountryPageThunk.js";
import { themeStyles } from "../../../utils/themeStyles.js"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export const PincodePage = () => {

    const { themeColor = "blue" } = useOutletContext() || {}
    const dispatch = useDispatch();
    const { toast } = useToast()


    const HRPincodeState = useSelector((state) => state.HRPincodePageReducer);
    const HRCityState = useSelector((state) => state.HRCityPageReducer);
    const HRState = useSelector((state) => state.HRStatePageReducer);
    const HRCountryState = useSelector((state) => state.HRCountryPageReducer);

    const [globalFilter, setGlobalFilter] = useState("");
    const [statefilter, setStatefilter] = useState("")
    const [countryFilter, setCountryFilter] = useState("")
    const [cityFilter, setCityFilter] = useState("")

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");

    const currentTheme = themeStyles[themeColor] || themeStyles.blue

    const filteredStates = useMemo(() => {
        setStatefilter("")
        setCityFilter("")
        if (!countryFilter || !Array.isArray(HRState?.stateByCountry)) return [];

        return HRState?.stateByCountry?.filter(
            (s) => s.countryId?._id?.toString() === countryFilter.toString()
        );

    }, [countryFilter, HRState.stateByCountry]);



    const filteredCities = useMemo(() => {
        setCityFilter("")
        if (!statefilter || !Array.isArray(HRCityState?.cityBystate)) return [];

        return HRCityState?.cityBystate.filter(
            (s) => s.stateId?._id?.toString() === statefilter.toString()
        );
    }, [statefilter, HRCityState.cityBystate]);


    const handlePageChange = (newPage) => {
        setPage(newPage);
    };


    useEffect(() => {
        dispatch(HandleGetHRCountry({ apiroute: "GETALL" }));
    }, [dispatch]);


    useEffect(() => {
        if (HRPincodeState.fetchData) {
            dispatch(HandleGetHRpincode({ apiroute: "GETALL" }));
        }
    }, [HRPincodeState.fetchData, dispatch]);


    const handleSortChange = (field) => {

        if (field === sortBy) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))
        }
        else {
            setSortBy(field)
            setSortOrder("asc")
        }

    }


    useEffect(() => {
        dispatch(
            HandleGetHRpincode({
                apiroute: "GETALL",
                query: {
                    page,
                    limit,
                    search: globalFilter,
                    countryId: countryFilter,
                    stateId: statefilter,
                    cityId: cityFilter,
                    sortBy,
                    sortOrder,
                },
            })
        );
    }, [page, globalFilter, countryFilter, statefilter, cityFilter, sortBy, sortOrder]);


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
        if (HRPincodeState.success.status) {
            toast({
                title: "Success",
                description: HRPincodeState.success.message,
                className: "border border-green-500 bg-green-50 text-green-800",
            });
        }

        if (HRPincodeState.error.status) {
            toast({
                variant: "destructive",
                title: "Error",
                description: HRPincodeState.error.message,
            });
        }

        dispatch(clearToast());
    }, [
        HRPincodeState.success.status,
        HRPincodeState.error.status
    ]);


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

    const getCountryDisplayName = () => {
        if (!countryFilter) return "All Countries"
        const country = HRCountryState?.data?.find(c => c._id === countryFilter)
        return country ? country.countryName : "All Countries"
    }

    const getStateDisplayName = () => {
        if (!statefilter) return "All States"
        const state = filteredStates?.find(s => s._id === statefilter)
        return state ? state.stateName : "All States"
    }

    const getCityDisplayName = () => {
        if (!cityFilter) return "All Cities"
        const city = filteredCities?.find(c => c._id === cityFilter)
        return city ? city.city : "All Cities"
    }

    return (
        <div className="department-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">

            {/* Header */}
            <div className="departments-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <MapPin className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Pincode</h1>
                </div>

                <CreatePincodeDialogBox themeColor={themeColor} />

            </div>

            {/* Search */}
            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="Search by Pincode, City, State or Country"
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className={`border-2 ${currentTheme.input} w-full h-full rounded-md px-3 focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none`}
                    />
                </div>

                <div className="flex gap-2 min-[250px]:flex-wrap md:flex-nowrap">
                    {/* //country */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className={`border-2 ${currentTheme.buttonOutline} min-[250px]:text-xs sm:text-sm`}>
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

                    {/* //state */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild disabled={!countryFilter}>
                            <Button variant="outline" className={`border-2 ${currentTheme.buttonOutline} min-[250px]:text-xs sm:text-sm`}>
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


                    {/* //city */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild disabled={!statefilter}>
                            <Button variant="outline" className={`border-2 ${currentTheme.buttonOutline} min-[250px]:text-xs sm:text-sm`}>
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
                            {filteredCities?.map((s) => (
                                <DropdownMenuItem key={s._id} onClick={() => setCityFilter(s._id)}>
                                    {s.city}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

            </div>

            {/* Table */}
            <div className="departments-data overflow-auto md:pe-5">
                <PincodeTable
                    data={HRPincodeState.data}
                    pagination={HRPincodeState.pagination}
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


