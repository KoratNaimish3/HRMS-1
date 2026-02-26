import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { CreateHolidayDialogBox } from "../../../components/common/Dashboard/dialogboxes";
import { Loading } from "../../../components/common/loading.jsx";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import { HandleGetHRHoliday } from "../../../redux/Thunks/HRHolidayPageThunk.js";
import { HolidayTable } from "../../../components/common/Dashboard/HolidayTable.jsx";
import { useToast } from "../../../hooks/use-toast.js"
import { clearToast } from "../../../redux/Slices/HRTimezonePageSlice.js";
import { HandleGetHRState, HandleGetHRStateByCountry } from "../../../redux/Thunks/HRStatePageThunk.js";
import { HandleGetHRCountry } from "../../../redux/Thunks/HRCountryPageThunk.js";
import { themeStyles } from "../../../utils/themeStyles.js";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";


export const HolidayPage = () => {

    const { themeColor = "blue" } = useOutletContext() || {}
    const dispatch = useDispatch();
    const { toast } = useToast()


    const HRHolidayState = useSelector((state) => state.HRHolidayPageReducer);
    const HRState = useSelector((state) => state.HRStatePageReducer);
    const HRCountryState = useSelector((state) => state.HRCountryPageReducer);


    const [globalFilter, setGlobalFilter] = useState("");
    const [statefilter, setStatefilter] = useState("")
    const [countryFilter, setCountryFilter] = useState("")

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");

    const currentTheme = themeStyles[themeColor] || themeStyles.blue

    const handleSortChange = (field) => {

        if (field === sortBy) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))
        }
        else {
            setSortBy(field)
            setSortOrder("asc")
        }

    }


    const filteredStates = useMemo(() => {
        setStatefilter("")
        if (!countryFilter || !Array.isArray(HRState?.stateByCountry)) return [];

        return HRState?.stateByCountry?.filter(
            (s) => s.countryId?._id?.toString() === countryFilter.toString()
        );

    }, [countryFilter, HRState.stateByCountry]);


    const handlePageChange = (newPage) => {
        setPage(newPage);
    };


    useEffect(() => {
        if (HRHolidayState.fetchData) {
            dispatch(HandleGetHRHoliday({ apiroute: "GETALL" }))
        }
    }, [HRHolidayState.fetchData])


    useEffect(() => {
        dispatch(
            HandleGetHRHoliday({
                apiroute: "GETALL",
                query: {
                    page,
                    limit,
                    search: globalFilter,
                    countryId: countryFilter,
                    stateId: statefilter,
                    sortBy,
                    sortOrder,
                },
            })
        );
    }, [page, globalFilter, countryFilter, statefilter, sortBy, sortOrder]);

    useEffect(() => {
        if (countryFilter) {
            dispatch(HandleGetHRStateByCountry({ apiroute: "GETBYCOUNTRY", query: { countryId: countryFilter } }));
        }
    }, [countryFilter])

    useEffect(() => {
        dispatch(HandleGetHRCountry({ apiroute: "GETALL" }));
    }, [dispatch]);


    useEffect(() => {
        if (HRHolidayState.success.status) {
            toast({
                title: "Success",
                description: HRHolidayState.success.message,
                className: "border border-green-500 bg-green-50 text-green-800",
            });
        }

        if (HRHolidayState.error.status) {
            toast({
                variant: "destructive",
                title: "Error",
                description: HRHolidayState.error.message,
            });
        }

        dispatch(clearToast());

    }, [
        HRHolidayState.success.status,
        HRHolidayState.error.status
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
        return country?.countryName || "All Countries"
    }

    const getStateDisplayName = () => {
        if (!statefilter) return "All States"
        const state = filteredStates?.find(s => s._id === statefilter)
        return state?.stateName || "All States"
    }

    return (
        <div className="department-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">

            {/* Header */}
            <div className="departments-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <MapPin className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Holiday</h1>
                </div>

                <CreateHolidayDialogBox themeColor={themeColor} />
            </div>


            {/* Search Bar */}
            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="search by Holiday Name, State, Country ..."
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className={`border-2 ${currentTheme.input} focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none focus:outline-none`}
                    />
                </div>

                <div className="filters-container flex gap-2 min-[250px]:flex-wrap md:flex-nowrap">
                    {/* Country Filter */}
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

                    {/* State Filter */}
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

                    {(globalFilter || countryFilter || statefilter) && (
                        <Button
                            variant="outline"
                            onClick={() => {
                                setGlobalFilter("");
                                setCountryFilter("");
                                setStatefilter("");
                            }}
                            className="border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white min-[250px]:text-xs sm:text-sm"
                        >
                            Clear Filters
                        </Button>
                    )}
                </div>
            </div>

            {/* Holiday Table */}
            <div className="departments-data overflow-auto md:pe-5">
                <HolidayTable
                    data={HRHolidayState.data}
                    pagination={HRHolidayState.pagination}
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
