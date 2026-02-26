import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { HandlePostEmployees } from "../../redux/Thunks/EmployeeThunk"
import { logout } from "../../redux/Slices/EmployeeSlice"
import { LogOut } from "lucide-react"

export const EmployeeDashboard = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = async () => {
        // Call logout API to clear server session and wait for it
        await dispatch(HandlePostEmployees({ apiroute: "LOGOUT", data: {} }))

        // Navigate to login (the logout reducer will be called automatically by the async thunk)
        navigate("/auth/employee/login", { replace: true })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
            {/* Header with Sign Out */}
            <div className="bg-white shadow-md border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-gray-800">Employee Dashboard</h1>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 hover:bg-red-50 text-gray-700 hover:text-red-600 border border-gray-200 hover:border-red-300"
                        >
                            <LogOut className="w-5 h-5" />
                            <span className="font-medium">Sign Out</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Dashboard Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                    <p className="text-4xl font-bold text-red-500">This is The Dashboard</p>
                </div>
            </div>
        </div>
    )
}