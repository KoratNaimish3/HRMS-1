import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
import { AlertCircle, Lock, PlayCircle, Settings2, ShieldCheck, CheckSquare, Plus } from "lucide-react"
import { gradientStyles, themeStyles } from "../../../../utils/themeStyles"

export const PayrollPeriodsTab = ({ themeColor = "blue" }) => {
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
    const [periods, setPeriods] = useState([
        {
            id: "PR-2023-11",
            month: "November 2023",
            startDate: "2023-11-01",
            endDate: "2023-11-30",
            status: "Open", // Open, Closed, Processed
            attendanceLocked: false,
            payrollLocked: false,
        },
        {
            id: "PR-2023-10",
            month: "October 2023",
            startDate: "2023-10-01",
            endDate: "2023-10-31",
            status: "Processed",
            attendanceLocked: true,
            payrollLocked: true,
        }
    ])

    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue
    const currentThemeClass = themeStyles[themeColor]?.buttonOutline || themeStyles.blue.buttonOutline
    const currentInputTheme = themeStyles[themeColor]?.input || themeStyles.blue.input

    const handleCreatePeriod = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const month = formData.get("month")
        const start = formData.get("startDate")
        const end = formData.get("endDate")

        // Overlap validation can be simulated here
        const newPeriod = {
            id: `PR-${start.substring(0, 7)}`,
            month: month,
            startDate: start,
            endDate: end,
            status: "Open",
            attendanceLocked: false,
            payrollLocked: false,
        }
        setPeriods([newPeriod, ...periods])
        setIsCreateDialogOpen(false)
    }

    const toggleAttendanceLock = (id) => {
        setPeriods(periods.map(p => p.id === id ? { ...p, attendanceLocked: !p.attendanceLocked } : p))
    }

    const togglePayrollLock = (id) => {
        setPeriods(periods.map(p => p.id === id ? { ...p, payrollLocked: !p.payrollLocked } : p))
    }

    const processPayroll = (id) => {
        setPeriods(periods.map(p => {
            if (p.id === id) {
                if (!p.attendanceLocked) {
                    alert("Attendance must be locked before processing payroll.")
                    return p
                }
                return { ...p, status: "Processed" }
            }
            return p
        }))
    }

    const toggleStatus = (id) => {
        setPeriods(periods.map(p => {
            if (p.id === id) {
                return { ...p, status: p.status === "Open" ? "Closed" : "Open" }
            }
            return p
        }))
    }

    const columns = useMemo(() => [
        { accessorKey: "id", header: "Period ID", meta: { headerAlign: "left" }, cell: ({ row }) => <span className="font-semibold text-slate-800">{row.original.id}</span> },
        { accessorKey: "month", header: "Month", meta: { headerAlign: "left" } },
        { accessorKey: "startDate", header: "Start Date" },
        { accessorKey: "endDate", header: "End Date" },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const s = row.original.status
                let variant = "secondary"
                if (s === "Open") variant = "default"
                if (s === "Processed") variant = "success"
                return (
                    <Badge variant={variant} className={s === "Processed" ? "bg-green-100 text-green-700 hover:bg-green-100 border-0" : s === "Open" ? "bg-blue-100 text-blue-700 hover:bg-blue-100 border-0" : "border-0 shadow-none bg-slate-100 text-slate-700"}>
                        {s}
                    </Badge>
                )
            }
        },
        {
            accessorKey: "locks",
            header: "Locks",
            cell: ({ row }) => {
                const attLocked = row.original.attendanceLocked
                const payLocked = row.original.payrollLocked
                return (
                    <div className="flex justify-center gap-2">
                        <Badge variant="outline" className={`border ${attLocked ? 'bg-red-50 text-red-600 border-red-200' : 'bg-slate-50 text-slate-500 border-slate-200'} text-[10px]`}>
                            {attLocked ? <Lock className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
                            ATT
                        </Badge>
                        <Badge variant="outline" className={`border ${payLocked ? 'bg-red-50 text-red-600 border-red-200' : 'bg-slate-50 text-slate-500 border-slate-200'} text-[10px]`}>
                            {payLocked ? <Lock className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
                            PAY
                        </Badge>
                    </div>
                )
            }
        },
        {
            id: "actions",
            header: "Actions",
            meta: { headerAlign: "left" },
            cell: ({ row }) => {
                const p = row.original
                const actionButtonBase = "btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors"

                return (
                    <div className="flex justify-start items-center gap-1 xl:gap-2">
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <button className={`${actionButtonBase} ${p.status === "Open" ? "border-slate-500 text-slate-500 hover:bg-slate-500 hover:text-white" : "border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white"}`} onClick={() => toggleStatus(p.id)}>
                                        <Settings2 className="h-4 w-4" />
                                    </button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{p.status === "Open" ? "Close Period" : "Open Period"}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <button className={`${actionButtonBase} border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white`} onClick={() => toggleAttendanceLock(p.id)}>
                                        <CheckSquare className="h-4 w-4" />
                                    </button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{p.attendanceLocked ? "Unlock Attendance" : "Lock Attendance"}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <button className={`${actionButtonBase} border-red-500 text-red-500 hover:bg-red-500 hover:text-white`} onClick={() => togglePayrollLock(p.id)}>
                                        <ShieldCheck className="h-4 w-4" />
                                    </button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{p.payrollLocked ? "Unlock Payroll" : "Lock Payroll"}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>

                        {p.status !== "Processed" && (
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button className={`${actionButtonBase} border-green-600 text-green-600 hover:bg-green-600 hover:text-white`} onClick={() => processPayroll(p.id)}>
                                            <PlayCircle className="h-4 w-4" />
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Process Payroll</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        )}
                    </div>
                )
            }
        }
    ], [themeColor, periods])

    return (
        <div className="flex flex-col gap-0">
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-bold text-slate-800">Payroll Periods</h2>
                <Button onClick={() => setIsCreateDialogOpen(true)} className={`bg-gradient-to-r ${currentGradient} text-white hover:text-white shadow-md border-0`}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Period
                </Button>
            </div>

            <ReusableTable
                data={periods}
                columns={columns}
                themeColor={themeColor}
                tableClassName="!border-0"
            />

            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Create New Payroll Period</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleCreatePeriod}>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="month">Month Description</Label>
                                <Input id="month" name="month" placeholder="e.g. December 2023" required className={currentInputTheme} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="startDate">Start Date</Label>
                                    <Input id="startDate" name="startDate" type="date" required className={currentInputTheme} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="endDate">End Date</Label>
                                    <Input id="endDate" name="endDate" type="date" required className={currentInputTheme} />
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
                            <Button type="submit" className={`bg-gradient-to-r ${currentGradient} text-white hover:text-white shadow-md border-0`}>Create Period</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}
