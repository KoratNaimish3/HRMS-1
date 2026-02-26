import { LogOut } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { HandlePostHumanResources } from "../../redux/Thunks/HRThunk"
import { clearDashboardData } from "../../redux/Slices/DashboardSlice"
import { ThemeColorCustomizer } from "./Theme Color Customizer"
import { useState } from "react"

export const HeaderControls = ({
    themeColor,
    setThemeColor,
    primaryFont,
    setPrimaryFont,
    bodyFont,
    setBodyFont,
    sidebarGradient,
    setSidebarGradient
}) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await dispatch(HandlePostHumanResources({ apiroute: "LOGOUT", data: {} }))
        dispatch(clearDashboardData())
        navigate("/auth/HR/login", { replace: true })
    }

    return (
        <div className="flex items-center gap-3 ml-auto">
            <ThemeColorCustomizer
                themeColor={themeColor}
                setThemeColor={setThemeColor}
                primaryFont={primaryFont}
                setPrimaryFont={setPrimaryFont}
                bodyFont={bodyFont}
                setBodyFont={setBodyFont}
                sidebarGradient={sidebarGradient}
                setSidebarGradient={setSidebarGradient}
            />

            <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 transition-all duration-300 border border-transparent hover:border-red-200"
                title="Sign Out"
            >
                <LogOut className="w-5 h-5" />
                <span className="font-medium text-sm">Sign Out</span>
            </button>
        </div>
    )
}
