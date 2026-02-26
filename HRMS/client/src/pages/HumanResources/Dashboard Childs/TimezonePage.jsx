import { useDispatch, useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { useOutletContext } from "react-router-dom"
import { CreateTimeZoneDialogBox } from "../../../components/common/Dashboard/dialogboxes"
import { Loading } from "../../../components/common/loading.jsx"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Building2, Globe } from "lucide-react"
import { TimezoneTable } from "../../../components/common/Dashboard/TimezoneTable.jsx"
import { HandleGetHRTimezone } from "../../../redux/Thunks/HRTimezonePageThunk.js"
import { useToast } from "../../../hooks/use-toast.js"
import { clearToast } from "../../../redux/Slices/HRTimezonePageSlice.js"
import { themeStyles } from "../../../utils/themeStyles.js"


export const TimezonePage = () => {

    const { themeColor = "blue" } = useOutletContext() || {}
    const dispatch = useDispatch()
    const { toast } = useToast()

    const HRTimezoneState = useSelector((state) => state.HRTimezonePageReducer)

    const [globalFilter, setGlobalFilter] = useState("")

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");

    const currentTheme = themeStyles[themeColor] || themeStyles.blue

    useEffect(() => {
        if (HRTimezoneState.fetchData) {
            dispatch(HandleGetHRTimezone({ apiroute: "GETALL" }))
        }
    }, [HRTimezoneState.fetchData])

    const handleSortChange = (field) => {
        if (field === sortBy) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))
        } else {
            setSortBy(field)
            setSortOrder("asc")
        }
    }


    useEffect(() => {
        dispatch(
            HandleGetHRTimezone({
                apiroute: "GETALL",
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
        if (HRTimezoneState.success.status) {
            toast({
                title: "Success",
                description: HRTimezoneState.success.message,
                className: "border border-green-500 bg-green-50 text-green-800",
            });
        }

        if (HRTimezoneState.error.status) {
            toast({
                variant: "destructive",
                title: "Error",
                description: HRTimezoneState.error.message,
            });
        }

        dispatch(clearToast());

    }, [
        HRTimezoneState.success.status,
        HRTimezoneState.error.status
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
                    <h1 className="text-xl font-bold text-slate-800">Timezone</h1>
                </div>
                <CreateTimeZoneDialogBox themeColor={themeColor} />
            </div>

            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="Search by Timezone Title "
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className={`border-2 ${currentTheme.input} w-full h-full rounded-md px-3 focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none`}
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
                <TimezoneTable
                    data={HRTimezoneState.data}
                    pagination={HRTimezoneState.pagination}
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