import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuItem,
} from "@/components/ui/sidebar"


import {
    LayoutDashboard,
    Users,
    ClipboardCheck,
    CalendarClock,
    CalendarDays,
    FolderKanban,
    FileText,
    Receipt,
    DollarSign,
    Calculator,
    FileBarChart,
    FileStack,
    BarChart3,
    Lock,
    Settings,
    Database,
    MapPin,
    Building2,
    Briefcase,
    ChevronDown,
    ChevronRight,
    Globe,
    Clock,
    Map,
    ClipboardList,
    CalendarMinus
} from "lucide-react"

import { NavLink } from "react-router-dom"
import { useState } from "react"

export function HRdashboardSidebar({ gradient = "ocean" }) {
    const [masterOpen, setMasterOpen] = useState(false)

    const scrollbarStyles = {
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(59, 130, 246, 0.5) rgba(30, 41, 59, 0.5)',
    }

    const gradients = {
        ocean: "[&_[data-sidebar=sidebar]]:from-slate-900 [&_[data-sidebar=sidebar]]:via-blue-900 [&_[data-sidebar=sidebar]]:to-slate-900",
        sunset: "[&_[data-sidebar=sidebar]]:from-slate-900 [&_[data-sidebar=sidebar]]:via-orange-900 [&_[data-sidebar=sidebar]]:to-slate-900",
        forest: "[&_[data-sidebar=sidebar]]:from-slate-900 [&_[data-sidebar=sidebar]]:via-green-800 [&_[data-sidebar=sidebar]]:to-slate-900",
        royal: "[&_[data-sidebar=sidebar]]:from-slate-900 [&_[data-sidebar=sidebar]]:via-purple-900 [&_[data-sidebar=sidebar]]:to-slate-900",
        crimson: "[&_[data-sidebar=sidebar]]:from-slate-900 [&_[data-sidebar=sidebar]]:via-red-900 [&_[data-sidebar=sidebar]]:to-slate-900",
        midnight: "[&_[data-sidebar=sidebar]]:from-gray-900 [&_[data-sidebar=sidebar]]:via-slate-900 [&_[data-sidebar=sidebar]]:to-black",
    }

    const selectedGradientClasses = gradients[gradient] || gradients.ocean

    const activeStyles = {
        ocean: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/50",
        sunset: "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/50",
        forest: "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-green-500/50",
        royal: "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/50",
        crimson: "bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg shadow-red-500/50",
        midnight: "bg-gradient-to-r from-stone-600 to-stone-500 text-white shadow-lg shadow-stone-500/50",
    }

    const selectedActiveStyle = activeStyles[gradient] || activeStyles.ocean

    const logoStyles = {
        ocean: {
            icon: "from-blue-500 to-cyan-500",
            glow: "from-blue-400 to-cyan-400",
            text: "from-blue-200 via-cyan-200 to-blue-300"
        },
        sunset: {
            icon: "from-orange-500 to-pink-500",
            glow: "from-orange-400 to-pink-400",
            text: "from-orange-200 via-pink-200 to-orange-300"
        },
        forest: {
            icon: "from-emerald-500 to-green-500",
            glow: "from-emerald-400 to-green-400",
            text: "from-emerald-200 via-green-200 to-emerald-300"
        },
        royal: {
            icon: "from-purple-500 to-indigo-500",
            glow: "from-purple-400 to-indigo-400",
            text: "from-purple-200 via-indigo-200 to-purple-300"
        },
        crimson: {
            icon: "from-red-500 to-rose-500",
            glow: "from-red-400 to-rose-400",
            text: "from-red-200 via-rose-200 to-red-300"
        },
        midnight: {
            icon: "from-stone-600 to-stone-500",
            glow: "from-stone-500 to-stone-400",
            text: "from-stone-200 via-gray-200 to-stone-300"
        }
    }

    const selectedLogoStyle = logoStyles[gradient] || logoStyles.ocean

    const menuItems = [
        {
            title: "Dashboard",
            icon: LayoutDashboard,
            path: "/HR/dashboard"
        },
        {
            title: "Employees",
            icon: Users,
            path: "/HR/employees"
        },
        {
            title: "Attendance",
            icon: ClipboardCheck,
            path: "/HR/attendance"
        },
        {
            title: "Leave & Holidays",
            icon: CalendarDays,
            path: "/HR/leave-holidays"
        },
        {
            title: "Projects & Timesheets",
            icon: FolderKanban,
            path: "/HR/projects-timesheets"
        },
        {
            title: "Policies",
            icon: FileText,
            path: "/HR/policies"
        },
        {
            title: "Expenses",
            icon: Receipt,
            path: "/HR/expenses"
        },
        {
            title: "Payroll",
            icon: DollarSign,
            path: "/HR/payroll"
        },
        {
            title: "Tax",
            icon: Calculator,
            path: "/HR/tax"
        },
        {
            title: "Payslips",
            icon: FileBarChart,
            path: "/HR/payslips"
        },
        {
            title: "Statutory Filings",
            icon: FileStack,
            path: "/HR/statutory-filings"
        },
        {
            title: "Reports",
            icon: BarChart3,
            path: "/HR/reports"
        },
        {
            title: "Audit & Locks",
            icon: Lock,
            path: "/HR/audit-locks"
        },
        {
            title: "Admin & Settings",
            icon: Settings,
            path: "/HR/admin-settings"
        }
    ]

    const masterSubmenu = [
        {
            title: "Location",
            icon: MapPin,
            path: "/HR/master/location"
        },
        {
            title: "Department",
            icon: Building2,
            path: "/HR/master/department"
        },
        {
            title: "Country",
            icon: Globe,
            path: "/HR/master/country"
        },
        {
            title: "State",
            icon: Map,
            path: "/HR/master/state"
        },
        {
            title: "City",
            icon: MapPin,
            path: "/HR/master/city"
        },
        {
            title: "Pincode",
            icon: ClipboardList,
            path: "/HR/master/pincode"
        },
        {
            title: "Timezone",
            icon: Clock,
            path: "/HR/master/timezone"
        },
        {
            title: "User Type",
            icon: ClipboardList,
            path: "/HR/master/usertype"
        },
        {
            title: "Job Type",
            icon: Briefcase,
            path: "/HR/master/jobtype"
        },
        {
            title: "Leave Type",
            icon: CalendarMinus,
            path: "/HR/master/leavetype"
        },
        {
            title: "Holiday",
            icon: CalendarDays,
            path: "/HR/master/holiday"
        },

        {
            title: "Id Proof Type",
            icon: CalendarDays,
            path: "/HR/master/idprooftype"
        },
        {
            title: "Leave Balance",
            icon: CalendarDays,
            path: "/HR/master/leavebalance"
        },
        {
            title: "Shift",
            icon: CalendarClock,
            path: "/HR/master/shift"
        },
    ]

    return (
        <Sidebar className={`border-r border-blue-800/30 [&_[data-sidebar=sidebar]]:bg-gradient-to-br ${selectedGradientClasses}`}>
            <SidebarHeader className="border-b border-blue-800/30 bg-black/20 backdrop-blur-sm">
                <div className="flex items-center gap-3 px-3 py-3">
                    <div className="relative">
                        <div className={`absolute inset-0 bg-gradient-to-br ${selectedLogoStyle.glow} rounded-lg blur-sm opacity-75`}></div>
                        <div className={`relative bg-gradient-to-br ${selectedLogoStyle.icon} p-2.5 rounded-lg shadow-lg`}>
                            <Briefcase className="w-6 h-6 text-white" />
                        </div>
                    </div>
                    <div>
                        <h1 className={`text-xl font-bold bg-gradient-to-r ${selectedLogoStyle.text} bg-clip-text text-transparent`}>
                            HRMS Portal
                        </h1>
                        <p className="text-xs text-white/80 font-medium">
                            Management System
                        </p>
                    </div>
                </div>
            </SidebarHeader>

            <SidebarContent
                className="px-2 py-4 [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-track]:bg-slate-800/50 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-blue-500/50 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-blue-400/70"
                style={scrollbarStyles}
            >
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-1.5">
                            {menuItems.map((item) => (
                                <SidebarMenuItem key={item.path}>
                                    <NavLink
                                        to={item.path}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 px-2 py-2 rounded-lg transition-all duration-300 group ${isActive
                                                ? selectedActiveStyle
                                                : "hover:bg-white/10 text-white/90 hover:text-white backdrop-blur-sm"
                                            }`
                                        }
                                    >
                                        {({ isActive }) => (
                                            <>
                                                <div className={`p-1.5 rounded-md transition-all duration-300 ${isActive
                                                    ? "bg-white/20"
                                                    : "group-hover:bg-white/10"
                                                    }`}>
                                                    <item.icon
                                                        className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${isActive ? "text-white scale-110" : "text-white/80 group-hover:text-white group-hover:scale-110"
                                                            }`}
                                                    />
                                                </div>
                                                <span className={`text-[15px] font-medium transition-all duration-300 ${isActive ? "translate-x-0.5" : ""
                                                    }`}>
                                                    {item.title}
                                                </span>
                                                {isActive && (
                                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>
                                                )}
                                            </>
                                        )}
                                    </NavLink>
                                </SidebarMenuItem>
                            ))}

                            <SidebarMenuItem>
                                <div>
                                    <button
                                        onClick={() => setMasterOpen(!masterOpen)}
                                        className="flex items-center gap-3 px-2 py-2 rounded-lg transition-all duration-300 group hover:bg-white/10 text-white/90 hover:text-white backdrop-blur-sm w-full"
                                    >
                                        <div className="p-1.5 rounded-md transition-all duration-300 group-hover:bg-white/10">
                                            <Database className="w-5 h-5 flex-shrink-0 transition-transform duration-300 text-white/80 group-hover:text-white group-hover:scale-110" />
                                        </div>
                                        <span className="text-[15px] font-medium transition-all duration-300">
                                            Master
                                        </span>
                                        {masterOpen ? (
                                            <ChevronDown className="ml-auto w-4 h-4 transition-transform duration-300" />
                                        ) : (
                                            <ChevronRight className="ml-auto w-4 h-4 transition-transform duration-300" />
                                        )}
                                    </button>

                                    {/* Submenu Items */}
                                    {masterOpen && (
                                        <div className="ml-6 mt-1.5 space-y-1">
                                            {masterSubmenu.map((subItem) => (
                                                <NavLink
                                                    key={subItem.path}
                                                    to={subItem.path}
                                                    className={({ isActive }) =>
                                                        `flex items-center gap-3 px-2 py-2 rounded-lg transition-all duration-300 group ${isActive
                                                            ? selectedActiveStyle
                                                            : "hover:bg-white/10 text-white/90 hover:text-white backdrop-blur-sm"
                                                        }`
                                                    }
                                                >
                                                    {({ isActive }) => (
                                                        <>
                                                            <div className={`p-1.5 rounded-md transition-all duration-300 ${isActive
                                                                ? "bg-white/20"
                                                                : "group-hover:bg-white/10"
                                                                }`}>
                                                                <subItem.icon
                                                                    className={`w-4 h-4 flex-shrink-0 transition-transform duration-300 ${isActive ? "text-white scale-110" : "text-white/80 group-hover:text-white group-hover:scale-110"
                                                                        }`}
                                                                />
                                                            </div>
                                                            <span className={`text-[14px] font-medium transition-all duration-300 ${isActive ? "translate-x-0.5" : ""
                                                                }`}>
                                                                {subItem.title}
                                                            </span>
                                                            {isActive && (
                                                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>
                                                            )}
                                                        </>
                                                    )}
                                                </NavLink>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>


        </Sidebar>
    )
}
