import { useDispatch, useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { useOutletContext } from "react-router-dom"
import { CreateDepartmentDialogBox } from "../../../components/common/Dashboard/dialogboxes"
import { DepartmentsTable } from "../../../components/common/Dashboard/DepartmentsTable"
import { HandleGetHRDepartments } from "../../../redux/Thunks/HRDepartmentPageThunk.js"
import { Loading } from "../../../components/common/loading.jsx"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Building2 } from "lucide-react"
import { mediumGradientStyles, themeStyles } from "../../../utils/themeStyles.js"

export const HRDepartmentPage = () => {
    const { themeColor = "blue" } = useOutletContext() || {}
    const dispatch = useDispatch()
    const HRDepartmentState = useSelector((state) => state.HRDepartmentPageReducer)
    const [globalFilter, setGlobalFilter] = useState("")

    const activeGradient = mediumGradientStyles[themeColor] || mediumGradientStyles.blue
    const currentTheme = themeStyles[themeColor] || themeStyles.blue

    useEffect(() => {
        if (HRDepartmentState.fetchData) {
            dispatch(HandleGetHRDepartments({ apiroute: "GETALL" }))
        }
    }, [HRDepartmentState.fetchData])

    useEffect(() => {
        dispatch(HandleGetHRDepartments({ apiroute: "GETALL" }))
    }, [])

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

    if (HRDepartmentState.isLoading) {
        return <Loading />
    }

    return (
        <div className="department-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">
            <div className="departments-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <Building2 className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Departments</h1>
                </div>
                <CreateDepartmentDialogBox themeColor={themeColor} />
            </div>

            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="Search by Department Name or Description..."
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
                <DepartmentsTable
                    data={HRDepartmentState.data}
                    globalFilter={globalFilter}
                    themeColor={themeColor}
                />
            </div>
        </div>
    )
}