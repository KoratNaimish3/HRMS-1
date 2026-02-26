import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { HRdashboardSidebar } from "../../components/ui/HRsidebar.jsx"
import { Outlet, useLocation } from "react-router-dom"
import { useState } from "react"
import { LayoutDashboard, Users, Clock, CalendarClock } from "lucide-react"
import { HeaderControls } from "./HeaderControls"
import Logo from "../../assets/Aanseacore-logo.png"

export const HRDashbaord = () => {
    const location = useLocation()

    const getPageHeader = () => {
        const colorClasses = {
            red: "text-red-600 bg-red-500/10",
            orange: "text-orange-600 bg-orange-500/10",
            yellow: "text-yellow-600 bg-yellow-500/10",
            green: "text-green-600 bg-green-500/10",
            blue: "text-blue-600 bg-blue-500/10",
            indigo: "text-indigo-600 bg-indigo-500/10",
            violet: "text-violet-600 bg-violet-500/10",
        }
        const selectedColorClass = colorClasses[themeColor] || colorClasses.blue
        const [textColor, bgColor] = selectedColorClass.split(" ")

        switch (location.pathname) {
            case "/HR/dashboard":
                return (
                    <div className="flex items-center gap-3">
                        <div className={`p-2 ${bgColor} rounded-lg`}>
                            <LayoutDashboard className={`w-5 h-5 ${textColor}`} />
                        </div>
                        <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
                    </div>
                )

            case "/HR/attendance":
                return (
                    <div className="flex items-center gap-3">
                        <div className={`p-2 ${bgColor} rounded-lg`}>
                            <Clock className={`w-5 h-5 ${textColor}`} />
                        </div>
                        <h1 className="text-xl font-bold text-slate-800">Attendance</h1>
                    </div>
                )
            case "/HR/master/shift":
                return (
                    <div className="flex items-center gap-3">
                        <div className={`p-2 ${bgColor} rounded-lg`}>
                            <CalendarClock className={`w-5 h-5 ${textColor}`} />
                        </div>
                        <h1 className="text-xl font-bold text-slate-800">Shift Master</h1>
                    </div>
                )
            default:
                return null
        }
    }

    const [themeColor, setThemeColor] = useState("blue")
    const [primaryFont, setPrimaryFont] = useState("inter")
    const [bodyFont, setBodyFont] = useState("inter")
    const [sidebarGradient, setSidebarGradient] = useState("ocean")

    // ... existing getPageHeader code ...

    return (
        <div className="HR-dashboard-container flex">
            <div className="HRDashboard-sidebar">
                <SidebarProvider>
                    <HRdashboardSidebar gradient={sidebarGradient} />
                    <div className="sidebar-container min-[250px]:absolute md:relative">
                        <SidebarTrigger />
                    </div>
                </SidebarProvider>
            </div>
            <div className="HRdashboard-container h-screen w-full min-[250px]:mx-1 md:mx-2 flex flex-col">
                <div className="flex items-center justify-between bg-[#ffffff] shadow-lg rounded-lg p-3 gap-3 bg-white/50 backdrop-blur-sm sticky top-0 z-10 text-nowrap">
                    <div className="flex items-center">
                        <img src={Logo} alt="Aanseacore" className="h-10 w-auto object-contain" />
                    </div>

                    <HeaderControls
                        themeColor={themeColor}
                        setThemeColor={setThemeColor}
                        primaryFont={primaryFont}
                        setPrimaryFont={setPrimaryFont}
                        bodyFont={bodyFont}
                        setBodyFont={setBodyFont}
                        sidebarGradient={sidebarGradient}
                        setSidebarGradient={setSidebarGradient}
                    />
                </div>

                {(() => {
                    const header = getPageHeader()
                    return header ? (
                        <div className="page-header-container mt-4 mb-1">
                            {header}
                        </div>
                    ) : null
                })()}

                <Outlet context={{ themeColor }} />
            </div>
        </div>
    )
}