import { useState, useRef, forwardRef, useImperativeHandle } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Pencil, Trash2, FileText, Send, X, Upload, Paperclip } from "lucide-react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { tableThemeStyles } from "../../../../utils/themeStyles"

// Helper for theme colors
const getThemeColor = (theme, type = "bg") => {
    const colors = {
        blue: { bg: "bg-blue-600", text: "text-blue-600", border: "border-blue-600", hover: "hover:bg-blue-700" },
        red: { bg: "bg-red-600", text: "text-red-600", border: "border-red-600", hover: "hover:bg-red-700" },
        green: { bg: "bg-green-600", text: "text-green-600", border: "border-green-600", hover: "hover:bg-green-700" },
        orange: { bg: "bg-orange-600", text: "text-orange-600", border: "border-orange-600", hover: "hover:bg-orange-700" },
        // ... add others as fallback or full list
    }
    return colors[theme] || colors.blue
}

const CATEGORIES = [
    { id: "travel", name: "Travel", limit: 1000 },
    { id: "meals", name: "Meals", limit: 100 },
    { id: "supplies", name: "Office Supplies", limit: 200 },
    { id: "training", name: "Training", limit: 500 },
]

export const MyExpenseClaims = forwardRef(({ themeColor = "blue" }, ref) => {
    // Mock Data State
    const [claims, setClaims] = useState([
        {
            id: "CLM-001",
            title: "Client Meeting - Oct",
            date: "2023-10-25",
            totalAmount: 120.00,
            status: "Approved",
            items: [
                { id: 1, category: "meals", amount: 120.00, taxable: true, receipt: "receipt.png" }
            ]
        },
        {
            id: "CLM-002",
            title: "Q3 Office Supplies",
            date: "2023-11-02",
            totalAmount: 45.50,
            status: "Submitted",
            items: [
                { id: 1, category: "supplies", amount: 45.50, taxable: true, receipt: "invoice.pdf" }
            ]
        },
        {
            id: "CLM-003",
            title: "London Conference",
            date: "2023-11-10",
            totalAmount: 0,
            status: "Draft",
            items: []
        },
    ])

    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [currentClaim, setCurrentClaim] = useState(null)
    const [claimTitle, setClaimTitle] = useState("")

    // Item Form State
    const [itemCategory, setItemCategory] = useState("")
    const [itemAmount, setItemAmount] = useState("")
    const [itemTaxable, setItemTaxable] = useState(false)
    const [itemReceipt, setItemReceipt] = useState(null)
    const [items, setItems] = useState([])
    const [errors, setErrors] = useState({})

    const currentTableStyle = tableThemeStyles[themeColor] || tableThemeStyles.blue

    const themeStyles = getThemeColor(themeColor)

    const handleCreateNew = () => {
        setCurrentClaim(null)
        setClaimTitle("")
        setItems([])
        setErrors({})
        resetItemForm()
        setIsDialogOpen(true)
    }

    useImperativeHandle(ref, () => ({
        openCreateDialog: handleCreateNew
    }))

    const handleEdit = (claim) => {
        if (claim.status !== "Draft") return
        setCurrentClaim(claim)
        setClaimTitle(claim.title)
        setItems([...claim.items])
        setErrors({})
        resetItemForm()
        setIsDialogOpen(true)
    }

    const resetItemForm = () => {
        setItemCategory("")
        setItemAmount("")
        setItemTaxable(false)
        setItemReceipt(null)
    }

    const handleAddItem = () => {
        const amount = parseFloat(itemAmount)
        const category = CATEGORIES.find(c => c.id === itemCategory)
        const newErrors = {}

        if (!itemCategory) newErrors.category = "Category is required"
        if (!itemAmount || isNaN(amount) || amount <= 0) newErrors.amount = "Valid amount is required"
        if (!itemReceipt) newErrors.receipt = "Receipt is available/mandatory"

        // Category Limit Validation
        if (category && amount > category.limit) {
            newErrors.amount = `Limit exceeded for ${category.name} (Max: ₹${category.limit})`
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        const newItem = {
            id: Date.now(),
            category: itemCategory,
            categoryName: category.name,
            amount: amount,
            taxable: itemTaxable,
            receipt: itemReceipt.name || "receipt.jpg"
        }

        setItems([...items, newItem])
        resetItemForm()
        setErrors({})
    }

    const handleRemoveItem = (itemId) => {
        setItems(items.filter(i => i.id !== itemId))
    }

    const handleSaveClaim = () => {
        const totalAmount = items.reduce((sum, item) => sum + item.amount, 0)

        if (currentClaim) {
            // Update Existing
            setClaims(claims.map(c => c.id === currentClaim.id ? {
                ...c,
                title: claimTitle,
                items: items,
                totalAmount: totalAmount
            } : c))
        } else {
            // Create New
            const newClaim = {
                id: `CLM-${Date.now()}`,
                title: claimTitle || "Untitled Claim",
                date: new Date().toISOString().split('T')[0],
                totalAmount: totalAmount,
                status: "Draft",
                items: items
            }
            setClaims([newClaim, ...claims])
        }
        setIsDialogOpen(false)
    }

    const handleSubmitClaim = (claimId) => {
        setClaims(claims.map(c => c.id === claimId ? { ...c, status: "Submitted" } : c))
    }

    const handleDeleteClaim = (claimId) => {
        setClaims(claims.filter(c => c.id !== claimId))
    }

    return (
        <div className="flex flex-col gap-4 h-full">
            <Card className="flex-1 overflow-auto shadow-md border-0 bg-white/50 backdrop-blur-sm">
                <CardContent className="p-0">
                    <Table className="border border-slate-200">
                        <TableHeader>
                            <TableRow className={`bg-gradient-to-r ${currentTableStyle.headerGradient}`}>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 border-r border-slate-200 last:border-r-0">ID</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 border-r border-slate-200 last:border-r-0">Today's Date</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 border-r border-slate-200 last:border-r-0">Description</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 text-center border-r border-slate-200 last:border-r-0">Total Amount</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 text-center border-r border-slate-200 last:border-r-0">Status</TableHead>
                                <TableHead className="font-bold text-[12px] uppercase text-slate-700 text-left border-r border-slate-200 last:border-r-0">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {claims.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                                        No expense claims found. Create one to get started.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                claims.map((claim) => (
                                    <TableRow key={claim.id} className={`transition-colors border-b border-slate-100 ${currentTableStyle.rowHover}`}>
                                        <TableCell className={`font-medium ${currentTableStyle.cellText} py-2 px-2 border-r border-slate-200 last:border-r-0 text-[13px]`}>{claim.id}</TableCell>
                                        <TableCell className="py-2 px-2 border-r border-slate-200 last:border-r-0 text-[13px]">{claim.date}</TableCell>
                                        <TableCell className="py-2 px-2 border-r border-slate-200 last:border-r-0 text-[13px]">{claim.title}</TableCell>
                                        <TableCell className="font-semibold py-2 px-2 text-center border-r border-slate-200 last:border-r-0 text-[13px]">₹{claim.totalAmount.toFixed(2)}</TableCell>
                                        <TableCell className="py-2 px-2 text-center border-r border-slate-200 last:border-r-0 text-[13px]">
                                            <Badge variant="outline" className={`
                                                ${claim.status === 'Approved' ? 'bg-green-100 text-green-700 border-green-200' :
                                                    claim.status === 'Submitted' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                                                        claim.status === 'Rejected' ? 'bg-red-100 text-red-700 border-red-200' :
                                                            'bg-slate-100 text-slate-700 border-slate-200'}
                                            `}>
                                                {claim.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-left py-2 px-2 border-r border-slate-200 last:border-r-0 text-[13px]">
                                            <div className="flex justify-start gap-1 xl:gap-2">
                                                {claim.status === 'Draft' && (
                                                    <>
                                                        <TooltipProvider>
                                                            <Tooltip>
                                                                <TooltipTrigger asChild>
                                                                    <button
                                                                        className="btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                                                                        onClick={() => handleEdit(claim)}
                                                                    >
                                                                        <Pencil className="w-4 h-4" />
                                                                    </button>
                                                                </TooltipTrigger>
                                                                <TooltipContent>
                                                                    <p>Edit Claim</p>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </TooltipProvider>

                                                        <TooltipProvider>
                                                            <Tooltip>
                                                                <TooltipTrigger asChild>
                                                                    <button
                                                                        className="btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                                                                        onClick={() => handleDeleteClaim(claim.id)}
                                                                    >
                                                                        <Trash2 className="w-4 h-4" />
                                                                    </button>
                                                                </TooltipTrigger>
                                                                <TooltipContent>
                                                                    <p>Delete Claim</p>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </TooltipProvider>

                                                        <TooltipProvider>
                                                            <Tooltip>
                                                                <TooltipTrigger asChild>
                                                                    <button
                                                                        className="btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                                                                        onClick={() => handleSubmitClaim(claim.id)}
                                                                    >
                                                                        <Send className="w-4 h-4" />
                                                                    </button>
                                                                </TooltipTrigger>
                                                                <TooltipContent>
                                                                    <p>Submit Claim</p>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </TooltipProvider>
                                                    </>
                                                )}
                                                {claim.status !== 'Draft' && (
                                                    <Button variant="ghost" className="h-5 text-slate-500 text-xs px-2" disabled>
                                                        View Only
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Create/Edit Modal */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{currentClaim ? "Edit Expense Claim" : "New Expense Claim"}</DialogTitle>
                        <DialogDescription>
                            Add items and attach receipts to your claim.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-6 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Claim Title / Description</Label>
                            <Input
                                id="title"
                                value={claimTitle}
                                onChange={(e) => setClaimTitle(e.target.value)}
                                placeholder="e.g. Client Visit to NYC"
                                className="border-slate-300 focus:ring-0 focus:border-blue-500"
                            />
                        </div>

                        {/* Items Section */}
                        <div className="border rounded-lg p-4 bg-slate-50/50 space-y-4">
                            <h3 className="font-semibold text-sm text-slate-700">Expense Items</h3>

                            {/* Add Item Form */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start bg-white p-3 rounded-md border shadow-sm">
                                <div className="md:col-span-3 space-y-1">
                                    <Label className="text-xs">Category</Label>
                                    <Select value={itemCategory} onValueChange={setItemCategory}>
                                        <SelectTrigger className={errors.category ? "border-red-500" : ""}>
                                            <SelectValue placeholder="Select Category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {CATEGORIES.map(cat => (
                                                <SelectItem key={cat.id} value={cat.id}>
                                                    {cat.name} (Limit: ₹{cat.limit})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.category && <span className="text-[10px] text-red-500">{errors.category}</span>}
                                </div>

                                <div className="md:col-span-2 space-y-1">
                                    <Label className="text-xs">Amount (₹)</Label>
                                    <Input
                                        type="number"
                                        value={itemAmount}
                                        onChange={(e) => setItemAmount(e.target.value)}
                                        placeholder="0.00"
                                        className={errors.amount ? "border-red-500" : ""}
                                    />
                                    {errors.amount && <span className="text-[10px] text-red-500 leading-tight block">{errors.amount}</span>}
                                </div>

                                <div className="md:col-span-3 space-y-1">
                                    <Label className="text-xs">Receipt</Label>
                                    <div className="flex items-center gap-2">
                                        <Input
                                            type="file"
                                            className={`text-xs h-9 cursor-pointer ${errors.receipt ? "border-red-500" : ""}`}
                                            onChange={(e) => setItemReceipt(e.target.files[0])}
                                        />
                                    </div>
                                    {errors.receipt && <span className="text-[10px] text-red-500">{errors.receipt}</span>}
                                </div>

                                <div className="md:col-span-2 flex items-center h-full pt-6">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="taxable" checked={itemTaxable} onCheckedChange={setItemTaxable} />
                                        <label
                                            htmlFor="taxable"
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                        >
                                            Taxable
                                        </label>
                                    </div>
                                </div>

                                <div className="md:col-span-2 pt-5">
                                    <Button onClick={handleAddItem} className="w-full bg-slate-800 hover:bg-slate-700 text-white" size="sm">
                                        <Plus className="w-3 h-3 mr-1" /> Add
                                    </Button>
                                </div>
                            </div>

                            {/* Items List */}
                            <div className="bg-white rounded-md border text-sm">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="h-8">
                                            <TableHead className="h-8">Category</TableHead>
                                            <TableHead className="h-8">Amount</TableHead>
                                            <TableHead className="h-8">Taxable</TableHead>
                                            <TableHead className="h-8">Receipt</TableHead>
                                            <TableHead className="h-8 text-right">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {items.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center text-slate-400 py-4">No items added yet</TableCell>
                                            </TableRow>
                                        ) : (
                                            items.map((item) => (
                                                <TableRow key={item.id}>
                                                    <TableCell>{item.categoryName}</TableCell>
                                                    <TableCell>₹{item.amount.toFixed(2)}</TableCell>
                                                    <TableCell>{item.taxable ? "Yes" : "No"}</TableCell>
                                                    <TableCell>
                                                        <div className="flex items-center gap-1 text-blue-600">
                                                            <Paperclip className="w-3 h-3" />
                                                            <span className="truncate max-w-[100px]">{item.receipt}</span>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-6 w-6 text-red-500 hover:bg-red-50"
                                                            onClick={() => handleRemoveItem(item.id)}
                                                        >
                                                            <X className="w-3 h-3" />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </div>

                            <div className="flex justify-end gap-3 items-center pt-2">
                                <span className="font-bold text-slate-700">Total:</span>
                                <span className="text-lg font-bold text-slate-900">
                                    ₹{items.reduce((sum, item) => sum + item.amount, 0).toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleSaveClaim} className={`${themeStyles.bg} hover:opacity-90 text-white`}>
                            Save Draft
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
})
