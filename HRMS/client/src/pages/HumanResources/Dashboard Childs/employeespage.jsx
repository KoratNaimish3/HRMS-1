import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useOutletContext } from "react-router-dom"
import { HandleGetHREmployees } from "../../../redux/Thunks/HREmployeesThunk.js"
import { HandleGetHRDepartments } from "../../../redux/Thunks/HRDepartmentPageThunk.js"
import { Loading } from "../../../components/common/loading.jsx"
import { AddEmployeesDialogBox } from "../../../components/common/Dashboard/dialogboxes.jsx"
import { EmployeesTable } from "../../../components/common/Dashboard/EmployeesTable.jsx"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Users, ChevronDown } from "lucide-react"
import { clearToast } from "../../../redux/Slices/HREmployeesPageSlice.js"
import { useToast } from "../../../hooks/use-toast.js"

export const HREmployeesPage = () => {
    const { themeColor = "blue" } = useOutletContext() || {}
    const dispatch = useDispatch()
    const { toast } = useToast()

    const HREmployeesState = useSelector((state) => state.HREmployeesPageReducer)
    const HRDepartmentState = useSelector((state) => state.HRDepartmentPageReducer)

    const HRPincodeState = useSelector((state) => state.HRPincodePageReducer);
    const HRCityState = useSelector((state) => state.HRCityPageReducer);
    const HRState = useSelector((state) => state.HRStatePageReducer);
    const HRCountryState = useSelector((state) => state.HRCountryPageReducer);

    const [globalFilter, setGlobalFilter] = useState("")
    const [departmentFilter, setDepartmentFilter] = useState("all")
    const [verificationFilter, setVerificationFilter] = useState("all")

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

    useEffect(() => {
        if (HREmployeesState.fetchData) {
            dispatch(HandleGetHREmployees({ apiroute: "GETALL" }))
        }
    }, [HREmployeesState.fetchData])

    useEffect(() => {
        dispatch(HandleGetHREmployees({ apiroute: "GETALL" }))
        dispatch(HandleGetHRDepartments({ apiroute: "GETALL" }))
    }, [])

    const departments = HRDepartmentState?.data || []

    const getDepartmentDisplayName = () => {
        if (departmentFilter === "all") return "All"
        if (departmentFilter === "unassigned") return "Unassigned"
        const dept = departments.find(d => d._id === departmentFilter)
        return dept?.name || "All"
    }

    const getVerificationDisplayName = () => {
        if (verificationFilter === "all") return "All"
        if (verificationFilter === "verified") return "Verified"
        return "Not Verified"
    }

    useEffect(() => {
        if (HREmployeesState.success.status) {
            toast({
                title: "Success",
                description: HREmployeesState.success.message,
                className: "border border-green-500 bg-green-50 text-green-800",
            });
        }

        if (HREmployeesState.error.status) {
            toast({
                variant: "destructive",
                title: "Error",
                description: HREmployeesState.error.message,
            });
        }

        dispatch(clearToast());

    }, [
        HREmployeesState.success.status,
        HREmployeesState.error.status
    ]);


    if (HREmployeesState.isLoading) {
        return <Loading />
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
        <div className="employee-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">
            {/* Header */}
            <div className="departments-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <Users className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Employees</h1>
                </div>

                <div className="add-employee-btn">
                    <AddEmployeesDialogBox themeColor={themeColor} />
                </div>
            </div>

            <div className="search-filter-bar flex flex-col md:flex-row gap-4 md:pe-5">
                <div className="search-container flex-1">
                    <Input
                        type="text"
                        placeholder="search by name, email, or contact..."
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className={`border-2 ${currentTheme.input} focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none focus:outline-none`}
                    />
                </div>

                <div className="filters-container flex gap-2 min-[250px]:flex-wrap md:flex-nowrap">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className={`border-2 ${currentTheme.button} hover:text-white min-[250px]:text-xs sm:text-sm`}>
                                Department: {getDepartmentDisplayName()}
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Filter by Department</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setDepartmentFilter("all")}>
                                All Departments
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setDepartmentFilter("unassigned")}>
                                Unassigned
                            </DropdownMenuItem>
                            {departments.map(dept => (
                                <DropdownMenuItem
                                    key={dept._id}
                                    onClick={() => setDepartmentFilter(dept._id)}
                                >
                                    {dept.name}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className={`border-2 ${currentTheme.button} hover:text-white min-[250px]:text-xs sm:text-sm`}>
                                Status: {getVerificationDisplayName()}
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Filter by Email Status</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setVerificationFilter("all")}>
                                All
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setVerificationFilter("verified")}>
                                Verified
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setVerificationFilter("not-verified")}>
                                Not Verified
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {(globalFilter || departmentFilter !== "all" || verificationFilter !== "all") && (
                        <Button
                            variant="outline"
                            onClick={() => {
                                setGlobalFilter("")
                                setDepartmentFilter("all")
                                setVerificationFilter("all")
                            }}
                            className="border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white min-[250px]:text-xs sm:text-sm"
                        >
                            Clear Filters
                        </Button>
                    )}
                </div>
            </div>

            <div className="employees-data overflow-auto md:pe-5">
                <EmployeesTable
                    data={HREmployeesState.data}
                    globalFilter={globalFilter}
                    departmentFilter={departmentFilter}
                    verificationFilter={verificationFilter}
                    themeColor={themeColor}
                />
            </div>
        </div>
    )
}
