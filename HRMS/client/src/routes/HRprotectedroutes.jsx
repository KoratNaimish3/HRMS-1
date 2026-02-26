import { HandleGetHumanResources } from "../redux/Thunks/HRThunk.js"
import { useDispatch, useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import { Loading } from "../components/common/loading.jsx"

export const HRProtectedRoutes = ({ children }) => {
    const dispatch = useDispatch()
    const HRState = useSelector((state) => state.HRReducer)
    const [isCheckingAuth, setIsCheckingAuth] = useState(true)

    // Check authentication on mount only once
    useEffect(() => {
        const checkAuth = async () => {
            if (!HRState.isAuthenticated) {
                try {
                    await dispatch(HandleGetHumanResources({ apiroute: "CHECKLOGIN" })).unwrap()
                    await dispatch(HandleGetHumanResources({ apiroute: "CHECK_VERIFY_EMAIL" })).unwrap()
                } catch (error) {
                    // Auth check failed, will redirect to login
                }
            }
            setIsCheckingAuth(false)
        }

        checkAuth()
    }, [dispatch])

    // Show loading while checking authentication
    if (isCheckingAuth || HRState.isLoading) {
        return <Loading />
    }

    // If not authenticated after check, redirect to login
    if (!HRState.isAuthenticated || !HRState.isAuthourized || !HRState.isVerified) {
        return <Navigate to="/auth/HR/login" replace />
    }

    return children
}