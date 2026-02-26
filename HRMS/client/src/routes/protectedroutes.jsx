import { Navigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { useEffect, useState } from "react"
import { HandleGetEmployees } from "../redux/Thunks/EmployeeThunk"
import { Loading } from "../components/common/loading.jsx"

export const ProtectedRoutes = ({ children }) => {
    const employeeState = useSelector((state) => state.employeereducer)
    const dispatch = useDispatch()
    const [isCheckingAuth, setIsCheckingAuth] = useState(true)

    // Check authentication on mount only once
    useEffect(() => {
        const checkAuth = async () => {
            if (!employeeState.isAuthenticated) {
                try {
                    await dispatch(HandleGetEmployees({ apiroute: "CHECKELOGIN" })).unwrap()
                } catch (error) {
                    // Auth check failed, will redirect to login
                }
            }
            setIsCheckingAuth(false)
        }

        checkAuth()
    }, [dispatch])

    // Show loading while checking authentication
    if (isCheckingAuth || employeeState.isLoading) {
        return <Loading />
    }

    // If not authenticated after check, redirect to login
    if (!employeeState.isAuthenticated) {
        return <Navigate to="/auth/employee/login" replace />
    }

    return children
}