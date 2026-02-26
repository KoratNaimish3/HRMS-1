import { useDispatch, useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { useOutletContext } from "react-router-dom"
import { ClipboardCheck } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Loading } from "../../../components/common/loading.jsx"

import { CreateLeaveBalanceDialogBox } from "../../../components/common/Dashboard/dialogboxes"
import { LeaveBalanceTable } from "../../../components/common/Dashboard/LeaveBalanceTable.jsx"

import { useToast } from "../../../hooks/use-toast.js"
import { themeStyles } from "../../../utils/themeStyles.js"
import { clearToast } from "../../../redux/Slices/HRLeaveBalanceSlice.js"
import { HandleGetHRLeaveBalance } from "../../../redux/Thunks/HRLeaveBalanceThunk.js"

export const LeaveBalancePage = () => {

    const { themeColor = "blue" } = useOutletContext() || {}
    const dispatch = useDispatch()
    const { toast } = useToast()

    const [page, setPage] = useState(1)
    const [limit] = useState(10)
    const [sortBy, setSortBy] = useState("createdAt")
    const [sortOrder, setSortOrder] = useState("desc")
    const [globalFilter, setGlobalFilter] = useState("")

    const LeaveBalanceState = useSelector(
        (state) => state.HRLeaveBalanceReduceer
    )

    const currentTheme = themeStyles[themeColor] || themeStyles.blue

    useEffect(() => {
        dispatch(
            HandleGetHRLeaveBalance({
                apiroute: "GETALL",
                query: {
                    page,
                    limit,
                    search: globalFilter,
                    sortBy,
                    sortOrder,
                },
            })
        )
    }, [dispatch, page, globalFilter, sortBy, sortOrder])

    useEffect(() => {
        if (LeaveBalanceState.fetchData) {
            dispatch(HandleGetHRLeaveBalance({ apiroute: "GETALL" }))
        }
    }, [LeaveBalanceState.fetchData, dispatch])

    useEffect(() => {
        if (LeaveBalanceState.success.status) {
            toast({
                title: "Success",
                description: LeaveBalanceState.success.message,
                className: "border border-green-500 bg-green-50 text-green-800",
            })
        }

        if (LeaveBalanceState.error.status) {
            toast({
                variant: "destructive",
                title: "Error",
                description: LeaveBalanceState.error.message,
            })
        }

        dispatch(clearToast())
    }, [
        LeaveBalanceState.success.status,
        LeaveBalanceState.error.status,
        dispatch
    ])

    const handleSortChange = (field) => {
        if (sortBy === field) {
            setSortOrder(prev => (prev === "asc" ? "desc" : "asc"))
        } else {
            setSortBy(field)
            setSortOrder("asc")
        }
    }

    const handlePageChange = (newPage) => {
        setPage(newPage)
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

    const selectedHeaderColor =
        headerColorClasses[themeColor] || headerColorClasses.blue

    const [headerTextColor, headerBgColor] =
        selectedHeaderColor.split(" ")

    return (
        <div className="department-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">

            {/* Header */}
            <div className="departments-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <ClipboardCheck className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">
                        Leave Balance
                    </h1>
                </div>

                <CreateLeaveBalanceDialogBox themeColor={themeColor} />
            </div>

            {/* Search */}
            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="Search by Year..."
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className={`border-2 ${currentTheme.input} w-full`}
                    />
                </div>

                {globalFilter && (
                    <Button
                        variant="outline"
                        onClick={() => setGlobalFilter("")}
                        className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                    >
                        Clear Search
                    </Button>
                )}
            </div>

            {/* Table */}
            <div className="departments-data overflow-auto md:pe-5">

                <LeaveBalanceTable
                    data={LeaveBalanceState.data}
                    pagination={LeaveBalanceState.pagination}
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
