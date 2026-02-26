import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom"
import { CreateStateDialogBox } from "../../../components/common/Dashboard/dialogboxes"

import { Loading } from "../../../components/common/loading.jsx";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, ChevronDown } from "lucide-react";
import { StateTable } from "../../../components/common/Dashboard/StateTable.jsx";
import { HandleGetHRState } from "../../../redux/Thunks/HRStatePageThunk.js";
import { useToast } from "../../../hooks/use-toast.js"
import { clearToast } from "../../../redux/Slices/HRStatePageSlice.js";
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


export const StatePage = () => {

    const { themeColor = "blue" } = useOutletContext() || {}
    const { toast } = useToast()
    const dispatch = useDispatch();

    const HRState = useSelector((state) => state.HRStatePageReducer);
    const HRCountryState = useSelector((state) => state.HRCountryPageReducer);

    const [globalFilter, setGlobalFilter] = useState("");
    const [countryFilter, setCountryFilter] = useState("");

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");

    const currentTheme = themeStyles[themeColor] || themeStyles.blue

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };


    useEffect(() => {
        if (HRState.fetchData) {
            dispatch(HandleGetHRState({ apiroute: "GETALL" }));
        }
    }, [HRState.fetchData]);

    const handleSortChange = (field) => {

        if (field === sortBy) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))
        } else {
            setSortBy(field)
            setSortOrder("asc")
        }
    }


    useEffect(() => {
        dispatch(HandleGetHRCountry({ apiroute: "GETALL" }));
    }, []);


    useEffect(() => {
        dispatch(
            HandleGetHRState({
                apiroute: "GETALL",
                query: {
                    page,
                    limit,
                    search: globalFilter,
                    countryId: countryFilter,
                    sortBy,
                    sortOrder,
                },
            })
        );
    }, [page, globalFilter, countryFilter, sortBy, sortOrder]);




    useEffect(() => {
        if (HRState.success.status) {
            toast({
                title: "Success",
                description: HRState.success.message,
                className: "border border-green-500 bg-green-50 text-green-800",
            });
        }

        if (HRState.error.status) {
            toast({
                variant: "destructive",
                title: "Error",
                description: HRState.error.message,
            });
        }

        dispatch(clearToast());

    }, [
        HRState.success.status,
        HRState.error.status
    ]);



    // if (HRState.isLoading) {
    //     return <Loading />;
    // }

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

    return (
        <div className="department-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">

            {/* Header */}
            <div className="departments-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <MapPin className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">State</h1>
                </div>
                <CreateStateDialogBox themeColor={themeColor} />

            </div>

            {/* Search Bar */}
            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="Search by State Name or Country Name"
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className={`border-2 ${currentTheme.input} focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none focus:outline-none`}
                    />
                </div>

                <div className="h-full">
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
                </div>
            </div>


            {/* Table */}
            <div className="departments-data overflow-auto md:pe-5">
                <StateTable
                    data={HRState.data}
                    pagination={HRState.pagination}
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


