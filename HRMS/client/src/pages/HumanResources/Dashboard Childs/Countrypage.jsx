import { useDispatch, useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { useOutletContext } from "react-router-dom"
import { CreateCountryDialogBox } from "../../../components/common/Dashboard/dialogboxes"
import { Loading } from "../../../components/common/loading.jsx"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"
import { CountryTable } from "../../../components/common/Dashboard/CountryTable.jsx"
import { HandleGetHRCountryByLimit } from "../../../redux/Thunks/HRCountryPageThunk.js"
import { useToast } from "../../../hooks/use-toast.js"
import { clearToast } from "../../../redux/Slices/HRCountryPageSlice.js"
import { themeStyles } from "../../../utils/themeStyles.js"

export const Countrypage = () => {

    const { themeColor = "blue" } = useOutletContext() || {}
    const { toast } = useToast()
    const dispatch = useDispatch()

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");

    const HRCountryState = useSelector((state) => state.HRCountryPageReducer)
    const [globalFilter, setGlobalFilter] = useState("")

    const currentTheme = themeStyles[themeColor] || themeStyles.blue

    useEffect(() => {
        if (HRCountryState.fetchData) {
            dispatch(HandleGetHRCountryByLimit({ apiroute: "GETBYLIMIT" }))
        }
    }, [HRCountryState.fetchData])


    const handleSortChange = (field) => {
        if (sortBy === field) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
        } else {
            setSortBy(field);
            setSortOrder("asc");
        }
    };

    useEffect(() => {
        dispatch(
            HandleGetHRCountryByLimit({
                apiroute: "GETBYLIMIT",
                query: {
                    page,
                    limit,
                    search: globalFilter,
                    sortBy,
                    sortOrder,
                },
            })
        );
    }, [page, globalFilter, sortBy, sortOrder]);

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };


    useEffect(() => {
        if (HRCountryState.success.status) {
            toast({
                title: "Success",
                description: HRCountryState.success.message,
                className: "border border-green-500 bg-green-50 text-green-800",
            });
        }

        if (HRCountryState.error.status) {
            toast({
                variant: "destructive",
                title: "Error",
                description: HRCountryState.error.message,
            });
        }

        dispatch(clearToast());

    }, [
        HRCountryState.success.status,
        HRCountryState.error.status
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

    return (
        <div className="department-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">
            <div className="departments-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <Globe className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Country</h1>
                </div>
                <CreateCountryDialogBox themeColor={themeColor} />
            </div>

            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="Search by Country Name or Country Code..."
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className={`border-2 ${currentTheme.input} focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none focus:outline-none`}
                    />
                </div>

                {globalFilter && (
                    <Button
                        variant="outline"
                        onClick={() => setGlobalFilter("")}
                        className="border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white min-[250px]:text-xs sm:text-sm"
                    >
                        Clear Search
                    </Button>
                )}
            </div>

            <div className="departments-data overflow-auto md:pe-5">
                <CountryTable
                    data={HRCountryState.countryByLimit}
                    pagination={HRCountryState.pagination}
                    onPageChange={handlePageChange}
                    onSortChange={handleSortChange}
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    themeColor={themeColor}
                />
            </div>
        </div>
    )
}