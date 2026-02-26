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

export function HRdashboardSidebar() {
    const [masterOpen, setMasterOpen] = useState(false)

    const scrollbarStyles = {
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(59, 130, 246, 0.5) rgba(30, 41, 59, 0.5)',
    }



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
            title: "Shifts & Rosters",
            icon: CalendarClock,
            path: "/HR/shifts-rosters"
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
    ]

    return (
        <Sidebar className="border-r border-blue-800/30 [&_[data-sidebar=sidebar]]:bg-gradient-to-br [&_[data-sidebar=sidebar]]:from-slate-900 [&_[data-sidebar=sidebar]]:via-blue-900 [&_[data-sidebar=sidebar]]:to-slate-900">
            <SidebarHeader className="border-b border-blue-800/30 bg-black/20 backdrop-blur-sm">
                <div className="flex items-center gap-3 px-3 py-3">
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg blur-sm opacity-75"></div>
                        <div className="relative bg-gradient-to-br from-blue-500 to-cyan-500 p-2.5 rounded-lg shadow-lg">
                            <Briefcase className="w-6 h-6 text-white" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-200 via-cyan-200 to-blue-300 bg-clip-text text-transparent">
                            HRMS Portal
                        </h1>
                        <p className="text-xs text-blue-300/70 font-medium">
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
                                                ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/50"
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
                                                <span className={`text-[14px] font-medium transition-all duration-300 ${isActive ? "translate-x-0.5" : ""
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
                                        className="flex items-center gap-2 px-2 py-2 rounded-lg transition-all duration-300 group hover:bg-white/10 text-white/90 hover:text-white backdrop-blur-sm w-full"
                                    >
                                        <div className="p-1.5 rounded-md transition-all duration-300 group-hover:bg-white/10">
                                            <Database className="w-5 h-5 flex-shrink-0 transition-transform duration-300 text-white/80 group-hover:text-white group-hover:scale-110" />
                                        </div>
                                        <span className="text-[14px] font-medium transition-all duration-300">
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
                                                            ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/50"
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
