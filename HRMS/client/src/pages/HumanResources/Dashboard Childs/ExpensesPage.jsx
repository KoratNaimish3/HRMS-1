import { useRef, useState, useEffect } from "react"
import { useOutletContext } from "react-router-dom"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/CustomTabs"
import { Button } from "@/components/ui/button"
import { Receipt, Plus } from "lucide-react"
import { gradientStyles } from "../../../utils/themeStyles"

import { MyExpenseClaims } from "./Expenses/MyExpenseClaims"
import { ExpenseApprovals } from "./Expenses/ExpenseApprovals"

export const HRExpensesPage = () => {
    const { themeColor = "blue" } = useOutletContext() || {}
    const [activeTab, setActiveTab] = useState("my-claims")
    const [pendingCreateAction, setPendingCreateAction] = useState(false)
    const myClaimsRef = useRef(null)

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

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue

    const themeButtonStyles = {
        blue: "bg-blue-600 hover:bg-blue-700",
        red: "bg-red-600 hover:bg-red-700",
        green: "bg-green-600 hover:bg-green-700",
        orange: "bg-orange-600 hover:bg-orange-700",
        indigo: "bg-indigo-600 hover:bg-indigo-700",
        violet: "bg-violet-600 hover:bg-violet-700",
        yellow: "bg-yellow-600 hover:bg-yellow-700 text-black",
    }
    const buttonClass = themeButtonStyles[themeColor] || themeButtonStyles.blue

    // Effect to open dialog after tab switch if requested
    useEffect(() => {
        if (activeTab === "my-claims" && pendingCreateAction && myClaimsRef.current) {
            // Small timeout to ensure component is fully ready/mounted
            const timer = setTimeout(() => {
                myClaimsRef.current.openCreateDialog()
                setPendingCreateAction(false)
            }, 50)
            return () => clearTimeout(timer)
        }
    }, [activeTab, pendingCreateAction])

    const handleCreateClick = () => {
        if (activeTab === "my-claims") {
            if (myClaimsRef.current) {
                myClaimsRef.current.openCreateDialog()
            }
        } else {
            setActiveTab("my-claims")
            setPendingCreateAction(true)
        }
    }

    return (
        <div className="expenses-page-content w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%]">
            <div className="expenses-heading flex justify-between items-center mt-3 px-1">
                <div className="flex items-center gap-3">
                    <div className={`p-2 ${headerBgColor} rounded-lg`}>
                        <Receipt className={`w-5 h-5 ${headerTextColor}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Expenses</h1>
                </div>

                <Button onClick={handleCreateClick} className={`bg-gradient-to-r ${currentGradient} md:px-3 flex md:py-2 md:text-[16px] h-[40px] min-[250px]:px-2 min-[250px]:py-1 min-[250px]:text-sm text-white font-[600] rounded-lg transition-all shadow-md hover:shadow-lg`}>
                    + Create Claim
                </Button>
            </div>

            <Tabs defaultValue="my-claims" value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col md:pe-3 p-3 border bg-white rounded-lg shadow-sm">
                <TabsList themeColor={themeColor} className="ml-1 w-full justify-start border-b border-slate-200 bg-transparent p-0">
                    <TabsTrigger value="my-claims">
                        My Expense Claims
                    </TabsTrigger>
                    <TabsTrigger value="approvals">
                        Expense Approvals
                    </TabsTrigger>
                </TabsList>
                <div className="flex-1 mt-4 overflow-hidden">
                    <TabsContent value="my-claims" className="h-full m-0">
                        <MyExpenseClaims ref={myClaimsRef} themeColor={themeColor} />
                    </TabsContent>
                    <TabsContent value="approvals" className="h-full m-0">
                        <ExpenseApprovals themeColor={themeColor} />
                    </TabsContent>
                </div>
            </Tabs>
        </div>
    )
}
