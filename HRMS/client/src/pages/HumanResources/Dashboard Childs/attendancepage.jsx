import { useState } from "react"
import { useOutletContext } from "react-router-dom"
import { Calendar, Clock, Users, Shield, BarChartBig } from "lucide-react"
import { MyAttendanceView } from "../../../components/common/Attendance/MyAttendanceView.jsx"
import { TeamAttendanceView } from "../../../components/common/Attendance/TeamAttendanceView.jsx"
import { AttendanceAdminView } from "../../../components/common/Attendance/AttendanceAdminView.jsx"
import { mediumGradientStyles, themeStyles } from "../../../utils/themeStyles.js"

export const HRAttendancePage = () => {
    const { themeColor = "blue" } = useOutletContext() || {}
    const [activeView, setActiveView] = useState("my-attendance")

    const activeGradient = mediumGradientStyles[themeColor] || mediumGradientStyles.blue
    const currentTheme = themeStyles[themeColor] || themeStyles.blue

    const views = [
        {
            id: "my-attendance",
            label: "My Attendance",
            icon: Calendar,
            description: "View your attendance records"
        },
        {
            id: "team-attendance",
            label: "Team Attendance",
            icon: Users,
            description: "Manage team attendance"
        },
        {
            id: "admin-console",
            label: "Admin Console",
            icon: Shield,
            description: "Administrative controls"
        }
    ]

    return (
        <div className="attendance-page-content w-full mx-auto my-10 mt-2 flex flex-col gap-5 h-[94%]">
            {/* Header Removed - Moved to Dashboard Layout */}

            {/* View Selector Tabs */}
            <div className="view-tabs flex gap-2 flex-wrap md:pe-5">
                {views.map(view => (
                    <button
                        key={view.id}
                        onClick={() => setActiveView(view.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${activeView === view.id
                            ? `bg-gradient-to-r ${activeGradient} text-white shadow-lg`
                            : 'bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-200'
                            }`}
                    >
                        <view.icon className={`w-5 h-5 ${activeView === view.id ? 'text-white' : currentTheme.text}`} />
                        <span>{view.label}</span>
                    </button>
                ))}
            </div>

            {/* View Content */}
            <div className="view-content overflow-auto md:pe-5">
                {activeView === "my-attendance" && <MyAttendanceView />}
                {activeView === "team-attendance" && <TeamAttendanceView />}
                {activeView === "admin-console" && <AttendanceAdminView />}
            </div>
        </div>
    )
}
