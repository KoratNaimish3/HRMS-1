import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, X, MessageSquare, Eye } from "lucide-react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { tableThemeStyles } from "../../../../utils/themeStyles"

const getThemeColor = (theme) => {
    const colors = {
        blue: { bg: "bg-blue-600", text: "text-blue-600", border: "border-blue-600", hover: "hover:bg-blue-700" },
        red: { bg: "bg-red-600", text: "text-red-600", border: "border-red-600", hover: "hover:bg-red-700" },
        green: { bg: "bg-green-600", text: "text-green-600", border: "border-green-600", hover: "hover:bg-green-700" },
        // ... default fallback
    }
    return colors[theme] || colors.blue
}

export const ExpenseApprovals = ({ themeColor = "blue" }) => {
    const themeStyles = getThemeColor(themeColor)
    const currentTableStyle = tableThemeStyles[themeColor] || tableThemeStyles.blue

    // Mock Data
    const [approvals, setApprovals] = useState([
        {
            id: "CLM-004",
            employee: "John Doe",
            role: "Sales Rep",
            dept: "Sales",
            date: "2023-11-15",
            description: "Client Dinner with TechCorp",
            amount: 185.50,
            status: "Pending Approval"
        },
        {
            id: "CLM-005",
            employee: "Sarah Connor",
            role: "Tech Lead",
            dept: "Engineering",
            date: "2023-11-16",
            description: "AWS Cloud Certification Exam",
            amount: 300.00,
            status: "Pending Approval"
        },
        {
            id: "CLM-006",
            employee: "Mike Ross",
            role: "Legal Intern",
            dept: "Legal",
            date: "2023-11-14",
            description: "Court Filing Fees",
            amount: 50.00,
            status: "Review Requested"
        }
    ])

    const handleAction = (id, action) => {
        // In a real app, this would call an API
        console.log(`Action: ${action} on claim ${id}`)
        // Remove from list for demo
        setApprovals(approvals.filter(a => a.id !== id))
    }

    return (
        <div className="flex flex-col gap-4 h-full">
            <Card className="flex-1 overflow-auto shadow-md border-0 bg-white/50 backdrop-blur-sm">
                <CardContent className="p-0">
                    <Table className="border border-slate-200">
                        <TableHeader>
                            <TableRow className={`bg-gradient-to-r ${currentTableStyle.headerGradient}`}>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 border-r border-slate-200 last:border-r-0">Claim ID</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 border-r border-slate-200 last:border-r-0">Employee</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 border-r border-slate-200 last:border-r-0">Date</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 border-r border-slate-200 last:border-r-0">Description</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 text-center border-r border-slate-200 last:border-r-0">Amount</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 text-center border-r border-slate-200 last:border-r-0">Status</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 text-left border-r border-slate-200 last:border-r-0">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {approvals.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                                        No pending approvals found. All caught up!
                                    </TableCell>
                                </TableRow>
                            ) : (
                                approvals.map((claim) => (
                                    <TableRow key={claim.id} className={`transition-colors border-b border-slate-100 ${currentTableStyle.rowHover}`}>
                                        <TableCell className={`font-medium ${currentTableStyle.cellText} py-2 px-2 border-r border-slate-200 last:border-r-0 text-[13px]`}>{claim.id}</TableCell>
                                        <TableCell className="py-2 px-2 border-r border-slate-200 last:border-r-0 text-[13px]">
                                            <div className="flex flex-col">
                                                <span className="font-medium text-slate-800">{claim.employee}</span>
                                                <span className="text-xs text-slate-500">{claim.role} • {claim.dept}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="py-2 px-2 border-r border-slate-200 last:border-r-0 text-[13px]">{claim.date}</TableCell>
                                        <TableCell className="max-w-[200px] truncate py-2 px-2 border-r border-slate-200 last:border-r-0 text-[13px]" title={claim.description}>
                                            {claim.description}
                                        </TableCell>
                                        <TableCell className="font-semibold py-2 px-2 text-center border-r border-slate-200 last:border-r-0 text-[13px]">₹{claim.amount.toFixed(2)}</TableCell>
                                        <TableCell className="py-2 px-2 text-center border-r border-slate-200 last:border-r-0 text-[13px]">
                                            <Badge variant="outline" className="bg-yellow-100 text-yellow-700 border-yellow-200">
                                                {claim.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-left py-2 px-2 border-r border-slate-200 last:border-r-0 text-[13px]">
                                            <div className="flex justify-start items-center gap-1 xl:gap-2">
                                                {/* View Details */}
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <button
                                                                className="btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors border-slate-500 text-slate-500 hover:bg-slate-500 hover:text-white"
                                                            >
                                                                <Eye className="w-4 h-4" />
                                                            </button>
                                                        </TooltipTrigger>
                                                        <TooltipContent><p>View Details</p></TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>

                                                {/* Approve */}
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <button
                                                                className="btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                                                                onClick={() => handleAction(claim.id, "approve")}
                                                            >
                                                                <Check className="w-4 h-4" />
                                                            </button>
                                                        </TooltipTrigger>
                                                        <TooltipContent><p>Approve Claim</p></TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>

                                                {/* Reject */}
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <button
                                                                className="btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                                                                onClick={() => handleAction(claim.id, "reject")}
                                                            >
                                                                <X className="w-4 h-4" />
                                                            </button>
                                                        </TooltipTrigger>
                                                        <TooltipContent><p>Reject Claim</p></TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>

                                                {/* Request Change */}
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <button
                                                                className="btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                                                                onClick={() => handleAction(claim.id, "request_change")}
                                                            >
                                                                <MessageSquare className="w-4 h-4" />
                                                            </button>
                                                        </TooltipTrigger>
                                                        <TooltipContent><p>Request Changes</p></TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
