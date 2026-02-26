import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { ReusableTable } from "@/components/common/Dashboard/ReusableTable"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { AlertTriangle, UserCog, History, PlusSquare, Search, Filter } from "lucide-react"
import { gradientStyles, themeStyles } from "../../../../utils/themeStyles"

export const PayrollReviewTab = ({ themeColor = "blue" }) => {
    const [filterCategory, setFilterCategory] = useState("all")
    const [isAdjustmentDialogOpen, setIsAdjustmentDialogOpen] = useState(false)
    const [selectedEmployee, setSelectedEmployee] = useState(null)

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue
    const currentThemeClass = themeStyles[themeColor]?.buttonOutline || themeStyles.blue.buttonOutline
    const currentInputTheme = themeStyles[themeColor]?.input || themeStyles.blue.input

    // Mock Data for Exceptions
    const [exceptions, setExceptions] = useState([
        {
            id: "E-102",
            employee: "Alice Johnson",
            type: "Negative Pay",
            details: "Base 15k, Deductions 16k",
            proposedFix: "Cap Deductions",
            amount: -1000
        },
        {
            id: "E-105",
            employee: "Bob Smith",
            type: "Missing Attendance",
            details: "12 days unlogged",
            proposedFix: "Prorate missing",
            amount: 0
        },
        {
            id: "E-201",
            employee: "Charlie Green",
            type: "Time > Expected",
            details: "Logs 220h against 160h expected",
            proposedFix: "Convert to Overtime",
            amount: 4500
        }
    ])

    const handleRecompute = (id) => {
        alert("Recomputing specific employee payroll...")
    }

    const openManualAdjustment = (empId) => {
        setSelectedEmployee(exceptions.find(e => e.id === empId))
        setIsAdjustmentDialogOpen(true)
    }

    const handleSaveAdjustment = (e) => {
        e.preventDefault()
        const fd = new FormData(e.target)
        // Add manual adjust logic here
        setIsAdjustmentDialogOpen(false)
    }

    const filteredExceptions = exceptions.filter(e => {
        if (filterCategory === "all") return true
        if (filterCategory === "negative") return e.type === "Negative Pay"
        if (filterCategory === "missing") return e.type === "Missing Attendance"
        if (filterCategory === "overtime") return e.type === "Time > Expected"
        return true
    })

    const columns = useMemo(() => [
        { accessorKey: "id", header: "Emp ID", meta: { headerAlign: "left" } },
        { accessorKey: "employee", header: "Employee", meta: { headerAlign: "left" }, cell: ({ row }) => <span className="font-semibold text-slate-800">{row.original.employee}</span> },
        {
            accessorKey: "type",
            header: "Exception Type",
            meta: { headerAlign: "left" },
            cell: ({ row }) => {
                const mapColors = {
                    "Negative Pay": "bg-red-100 text-red-700",
                    "Missing Attendance": "bg-yellow-100 text-yellow-700",
                    "Time > Expected": "bg-blue-100 text-blue-700",
                }
                const cl = mapColors[row.original.type] || "bg-slate-100 text-slate-700"
                return <Badge variant="outline" className={`border-0 ${cl}`}>{row.original.type}</Badge>
            }
        },
        { accessorKey: "details", header: "Details", meta: { headerAlign: "left" } },
        { accessorKey: "amount", header: "Impact Amt", cell: ({ row }) => <span className="font-medium text-slate-700">{row.original.amount !== 0 ? `₹${row.original.amount}` : '-'}</span> },
        {
            id: "actions",
            header: "Actions",
            meta: { headerAlign: "left" },
            cell: ({ row }) => {
                const actionButtonBase = "btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors"
                return (
                    <div className="flex justify-start items-center gap-2">
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <button className={`${actionButtonBase} border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white`} onClick={() => alert("Drill down view coming soon.")}>
                                        <Search className="h-4 w-4" />
                                    </button>
                                </TooltipTrigger>
                                <TooltipContent><p>Drill Down</p></TooltipContent>
                            </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <button className={`${actionButtonBase} border-green-600 text-green-600 hover:bg-green-600 hover:text-white`} onClick={() => handleRecompute(row.original.id)}>
                                        <History className="h-4 w-4" />
                                    </button>
                                </TooltipTrigger>
                                <TooltipContent><p>Recompute Employee</p></TooltipContent>
                            </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <button className={`${actionButtonBase} border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white`} onClick={() => openManualAdjustment(row.original.id)}>
                                        <PlusSquare className="h-4 w-4" />
                                    </button>
                                </TooltipTrigger>
                                <TooltipContent><p>Add Manual Adjustment</p></TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </div>
                )
            }
        }
    ], [themeColor])

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center mb-2 gap-4 flex-wrap">
                <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-lg text-yellow-800 text-sm">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    <strong>Attention:</strong> 3 Exceptions require your review before final lock.
                </div>

                <div className="flex gap-2 p-1 bg-slate-100 rounded-lg flex-wrap">
                    <Button variant="outline" className={filterCategory === "all" ? `bg-gradient-to-r ${currentGradient} text-white hover:text-white border-0 shadow-md` : "text-slate-600 border-transparent bg-transparent hover:bg-slate-200"} size="sm" onClick={() => setFilterCategory("all")}>All Exceptions</Button>
                    <Button variant="outline" className={filterCategory === "negative" ? `bg-gradient-to-r ${currentGradient} text-white hover:text-white border-0 shadow-md` : "text-slate-600 border-transparent bg-transparent hover:bg-slate-200"} size="sm" onClick={() => setFilterCategory("negative")}>Negative Pay</Button>
                    <Button variant="outline" className={filterCategory === "missing" ? `bg-gradient-to-r ${currentGradient} text-white hover:text-white border-0 shadow-md` : "text-slate-600 border-transparent bg-transparent hover:bg-slate-200"} size="sm" onClick={() => setFilterCategory("missing")}>Missing Attendance</Button>
                    <Button variant="outline" className={filterCategory === "overtime" ? `bg-gradient-to-r ${currentGradient} text-white hover:text-white border-0 shadow-md` : "text-slate-600 border-transparent bg-transparent hover:bg-slate-200"} size="sm" onClick={() => setFilterCategory("overtime")}>Time &gt; Expected</Button>
                </div>
            </div>

            <ReusableTable
                data={filteredExceptions}
                columns={columns}
                themeColor={themeColor}
                tableClassName="!border-0"
            />

            <Dialog open={isAdjustmentDialogOpen} onOpenChange={setIsAdjustmentDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Manual Adjustment for {selectedEmployee?.employee}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSaveAdjustment}>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="reason">Adjustment Reason</Label>
                                <Input id="reason" name="reason" placeholder="e.g. Correcting missing day" required className={currentInputTheme} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="type">Type</Label>
                                    <select id="type" name="type" className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${currentInputTheme}`}>
                                        <option value="addition">Addition (+)</option>
                                        <option value="deduction">Deduction (-)</option>
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="amount">Amount (₹)</Label>
                                    <Input id="amount" name="amount" type="number" required placeholder="0.00" className={currentInputTheme} />
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setIsAdjustmentDialogOpen(false)}>Cancel</Button>
                            <Button type="submit" className={`bg-gradient-to-r ${currentGradient} text-white hover:text-white shadow-md border-0`}>Save Adjustment</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}
