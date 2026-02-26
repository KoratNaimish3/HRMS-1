import { useState } from "react"
import { useOutletContext } from "react-router-dom"
import { DollarSign } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/CustomTabs"
import { PayrollPeriodsTab } from "./Payroll/PayrollPeriods"
import { PayrollRunWizardTab } from "./Payroll/PayrollRunWizard"
import { PayrollReviewTab } from "./Payroll/PayrollReview"

export const HRPayrollPage = () => {
    const [activeTab, setActiveTab] = useState("periods")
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

    const selectedHeaderColor = headerColorClasses[themeColor] || headerColorClasses.blue
    const [headerTextColor, headerBgColor] = selectedHeaderColor.split(" ")

    const tabs = [
        { id: "periods", label: "Payroll Periods" },
        { id: "wizard", label: "Payroll Run Wizard" },
        { id: "review", label: "Payroll Review & Exceptions" },
    ]

    return (
        <div className="w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">
            <div className="flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <DollarSign className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Payroll Management</h1>
                </div>
            </div>

            <div className="flex-1 overflow-hidden p-0">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="tabs-container bg-white rounded-lg shadow-sm border h-full flex flex-col md:pe-3 p-3">
                    <TabsList themeColor={themeColor} className="ml-0 w-full justify-start border-b border-slate-200 bg-transparent p-0 mb-2 shrink-0 flex-nowrap">
                        {tabs.map((tab) => (
                            <TabsTrigger key={tab.id} value={tab.id}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    <TabsContent value="periods" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <PayrollPeriodsTab themeColor={themeColor} />
                    </TabsContent>

                    <TabsContent value="wizard" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <PayrollRunWizardTab themeColor={themeColor} />
                    </TabsContent>

                    <TabsContent value="review" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <PayrollReviewTab themeColor={themeColor} />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
