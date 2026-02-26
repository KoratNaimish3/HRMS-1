import { KeyDetailBoxContentWrapper } from "../../../components/common/Dashboard/contentwrappers.jsx"
import { SalaryChart } from "../../../components/common/Dashboard/salarychart.jsx"
import { DataTable } from "../../../components/common/Dashboard/datatable.jsx"
import { useEffect } from "react"
import { HandleGetDashboard } from "../../../redux/Thunks/DashboardThunk.js"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Loading } from "../../../components/common/loading.jsx"

export const HRDashboardPage = () => {
    const DashboardState = useSelector((state) => state.dashboardreducer)
    const dispatch = useDispatch()
    const DataArray = [
        {
            icon: "users",
            dataname: "employees",
            path: "/HR/employees",
            gradient: "from-blue-600 to-indigo-700",
            borderColor: "border-blue-600"
        },
        {
            icon: "briefcase",
            dataname: "departments",
            path: "/HR/departments",
            gradient: "from-purple-600 to-pink-700",
            borderColor: "border-purple-600"
        },
        {
            icon: "calendar",
            dataname: "leaves",
            path: "/HR/leaves",
            gradient: "from-green-600 to-emerald-700",
            borderColor: "border-green-600"
        },
        {
            icon: "clock",
            dataname: "requestes",
            path: "/HR/requestes",
            gradient: "from-orange-600 to-red-700",
            borderColor: "border-orange-600"
        }
    ]

    useEffect(() => {
        dispatch(HandleGetDashboard({ apiroute: "GETDATA" }))
    },[])

    // Show loading while fetching data or if data hasn't been loaded yet
    if (DashboardState.isLoading || !DashboardState.data) {
        return (
            <Loading />
        )
    }


    return (
        <>
            <KeyDetailBoxContentWrapper imagedataarray={DataArray} data={DashboardState.data} />
            <div className="mt-5 mb-5 salary-notices-container h-3/4 grid min-[250px]:grid-cols-1 lg:grid-cols-2 min-[250px]:gap-3 xl:gap-3">
                <SalaryChart balancedata={DashboardState.data} />
                <DataTable noticedata={DashboardState.data} />
            </div>
        </>
    )
}