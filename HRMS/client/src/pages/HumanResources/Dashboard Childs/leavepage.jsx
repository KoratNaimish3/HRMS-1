import { useState } from "react"
import { useOutletContext } from "react-router-dom"
import { gradientStyles } from "../../../utils/themeStyles.js"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import { AddLeaveRequestDialog } from "../../../components/common/Dashboard/leaveDialogs"
import { MyLeaveRequestTab } from "../../../components/common/Dashboard/LeaveTabs/MyLeaveRequestTab"
import { MyLeaveBalanceTab } from "../../../components/common/Dashboard/LeaveTabs/MyLeaveBalanceTab"
import { UserLeaveRequestTab } from "../../../components/common/Dashboard/LeaveTabs/UserLeaveRequestTab"
import { UserLeaveBalanceTab } from "../../../components/common/Dashboard/LeaveTabs/UserLeaveBalanceTab"
import { LeaveTypesTab } from "../../../components/common/Dashboard/LeaveTabs/LeaveTypesTab"
import { HolidayCalendarTab } from "../../../components/common/Dashboard/LeaveTabs/HolidayCalendarTab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/CustomTabs"

export const HRLeavePage = () => {
    const [activeTab, setActiveTab] = useState("my-leave-request")
    const { themeColor = "blue" } = useOutletContext() || {}

    const headerColorClasses = {
        red: "text-red-600 bg-red-500/10",
        orange: "text-orange-600 bg-orange-500/10",
        yellow: "text-yellow-600 bg-yellow-500/10",
        green: "text-green-600 bg-green-500/10",
        blue: "text-blue-600 bg-blue-500/10",
        indigo: "text-indigo-600 bg-indigo-500/10",
        violet: "text-violet-600 bg-violet-500/10",
    }

    const hoverTextClasses = {
        red: "hover:text-red-700",
        orange: "hover:text-orange-700",
        yellow: "hover:text-yellow-700",
        green: "hover:text-green-700",
        blue: "hover:text-blue-700",
        indigo: "hover:text-indigo-700",
        violet: "hover:text-violet-700",
    }

    const selectedHeaderColor = headerColorClasses[themeColor] || headerColorClasses.blue
    const [headerTextColor, headerBgColor] = selectedHeaderColor.split(" ")

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue
    const currentHoverText = hoverTextClasses[themeColor] || hoverTextClasses.blue

    const tabs = [
        { id: "user-leave-request", label: "User Leave Request" },
        { id: "user-leave-balance", label: "User Leave Balance" },
        { id: "my-leave-request", label: "My Leave Request" },
        { id: "my-leave-balance", label: "My Leave Balance" },
        { id: "leave-types", label: "Leave Types" },
        { id: "holiday-calendar", label: "Holiday Calendar" }
    ]

    return (
        <div className="leave-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">
            <div className="leave-heading flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <Calendar className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Leaves</h1>
                </div>
                <div className="add-leave-btn">
                    <AddLeaveRequestDialog themeColor={themeColor} />
                </div>
            </div>

            <div className="flex-1 overflow-hidden p-0">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="tabs-container bg-white rounded-lg shadow-sm border h-full flex flex-col md:pe-3 p-3">
                    <TabsList themeColor={themeColor} className="ml-0 w-full justify-start border-b border-slate-200 bg-transparent p-0 mb-4 shrink-0 flex-nowrap">
                        {tabs.map((tab) => (
                            <TabsTrigger key={tab.id} value={tab.id}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    <TabsContent value="user-leave-request" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <UserLeaveRequestTab themeColor={themeColor} />
                    </TabsContent>
                    <TabsContent value="user-leave-balance" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <UserLeaveBalanceTab themeColor={themeColor} />
                    </TabsContent>
                    <TabsContent value="my-leave-request" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <MyLeaveRequestTab themeColor={themeColor} />
                    </TabsContent>
                    <TabsContent value="my-leave-balance" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <MyLeaveBalanceTab themeColor={themeColor} />
                    </TabsContent>
                    <TabsContent value="leave-types" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <LeaveTypesTab />
                    </TabsContent>
                    <TabsContent value="holiday-calendar" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <HolidayCalendarTab />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
