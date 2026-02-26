import { useState, useMemo, useEffect } from "react"
import { useOutletContext } from "react-router-dom"
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    flexRender,
} from "@tanstack/react-table"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2, Clock, Moon, Sun } from "lucide-react"
import { tableThemeStyles } from "../../../utils/themeStyles.js"
import {
    Dialog,
    DialogContent,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const DeleteShiftDialogBox = ({ shiftData, onDelete, icon, buttonClass }) => {
    return (
        <div className="delete-shift-dialog-container">
            <Dialog>
                <DialogTrigger className={`btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors ${buttonClass}`}>
                    {icon}
                </DialogTrigger>
                <DialogContent className="max-w-[315px] sm:max-w-[500px]">
                    <div className="delete-confirmation-container p-2">
                        {/* Shift Info Card */}
                        <div className="shift-info-card bg-gray-50 border-2 border-gray-200 rounded-lg p-2 mb-6">
                            <div className="flex items-center gap-3">
                                <div className="avatar bg-gradient-to-br from-red-600 to-red-800 rounded-full w-14 h-14 flex items-center justify-center text-white font-bold text-xl shadow-md">
                                    <shiftData.icon className="w-6 h-6" />
                                </div>
                                <div className="shift-details flex-1">
                                    <h3 className="font-bold text-lg text-gray-800">
                                        {shiftData.name}
                                    </h3>
                                    <p className="text-sm text-gray-600 block">
                                        {shiftData.startTime} - {shiftData.endTime}
                                    </p>
                                    <span className="text-xs text-gray-500 font-medium">
                                        {shiftData.breakDuration} Break • {shiftData.graceTime} Grace
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Confirmation Question */}
                        <div className="confirmation-question text-center mb-6 px-4 sm:px-10">
                            <p className="text-[18px] sm:text-[20px] font-semibold text-gray-800">
                                Are you absolutely sure you want to delete this shift?
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="action-buttons flex gap-3 justify-center">
                            <DialogClose asChild>
                                <Button className="flex-1 bg-gray-500 border-2 border-gray-500 px-4 sm:px-6 py-3 text-white font-bold rounded-lg hover:bg-gray-600 transition-all shadow-md">
                                    Cancel
                                </Button>
                            </DialogClose>
                            <DialogClose asChild>
                                <Button
                                    className="flex-1 bg-red-600 border-2 border-red-600 px-4 sm:px-6 py-3 text-white font-bold rounded-lg hover:bg-red-700 transition-all shadow-md hover:shadow-lg"
                                    onClick={() => onDelete(shiftData._id)}
                                >
                                    Yes, Delete
                                </Button>
                            </DialogClose>
                        </div>

                        {/* Additional Note */}
                        <p className="text-xs text-gray-500 text-center mt-4">
                            This action will be logged for audit purposes
                        </p>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

const EditShiftDialogBox = ({ shiftData, onEdit, icon, buttonClass }) => {
    const [open, setOpen] = useState(false)
    const [formData, setFormData] = useState(shiftData)

    useEffect(() => {
        setFormData(shiftData)
    }, [shiftData, open])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = () => {
        onEdit(formData)
        setOpen(false)
    }

    return (
        <div className="edit-shift-dialog-container">
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger className={`btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors ${buttonClass}`}>
                    {icon}
                </DialogTrigger>
                <DialogContent className="max-w-[95vw] sm:max-w-[600px] bg-white shadow-lg overflow-hidden">
                    <div className="edit-employee-container flex flex-col gap-6">
                        {/* Header */}
                        <div className="heading border-b-2 border-green-200 pb-4">
                            <h1 className="font-bold text-2xl text-green-800 flex items-center gap-3">
                                <span className="bg-green-100 p-2 rounded-lg">✏️</span>
                                Edit Shift Details
                            </h1>
                            <p className="text-sm text-gray-600 mt-2">Update shift information</p>
                        </div>

                        {/* Form Sections */}
                        <div className="form-sections grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-group md:col-span-2">
                                <Label className="text-sm font-semibold text-gray-700 mb-2 block">Shift Name</Label>
                                <Input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter shift name"
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="form-group">
                                <Label className="text-sm font-semibold text-gray-700 mb-2 block">Start Time</Label>
                                <Input
                                    name="startTime"
                                    value={formData.startTime}
                                    onChange={handleChange}
                                    placeholder="e.g. 09:00 AM"
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="form-group">
                                <Label className="text-sm font-semibold text-gray-700 mb-2 block">End Time</Label>
                                <Input
                                    name="endTime"
                                    value={formData.endTime}
                                    onChange={handleChange}
                                    placeholder="e.g. 06:00 PM"
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="form-group">
                                <Label className="text-sm font-semibold text-gray-700 mb-2 block">Break Duration</Label>
                                <Input
                                    name="breakDuration"
                                    value={formData.breakDuration}
                                    onChange={handleChange}
                                    placeholder="e.g. 60 Mins"
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="form-group">
                                <Label className="text-sm font-semibold text-gray-700 mb-2 block">Grace Time</Label>
                                <Input
                                    name="graceTime"
                                    value={formData.graceTime}
                                    onChange={handleChange}
                                    placeholder="e.g. 15 Mins"
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="form-group md:col-span-2">
                                <Label className="text-sm font-semibold text-gray-700 mb-2 block">Status</Label>
                                <Select
                                    name="status"
                                    value={formData.status}
                                    onValueChange={(val) => handleSelectChange("status", val)}
                                >
                                    <SelectTrigger className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-green-500 focus:outline-none transition-colors">
                                        <SelectValue placeholder="Select Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Active">Active</SelectItem>
                                        <SelectItem value="Inactive">Inactive</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="action-buttons flex gap-3 justify-end mt-4 pt-4 border-t">
                            <Button
                                variant="outline"
                                onClick={() => setOpen(false)}
                                className="bg-gray-100 border-2 border-gray-300 px-6 py-2 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-all"
                            >
                                Cancel
                            </Button>
                            <Button
                                className="bg-green-600 border-2 border-green-600 px-6 py-2 text-white font-bold rounded-lg hover:bg-green-700 transition-all shadow-md hover:shadow-lg"
                                onClick={handleSubmit}
                            >
                                Update Details
                            </Button>
                        </div>

                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export const ShiftPage = () => {
    const { themeColor = "blue" } = useOutletContext() || {}
    const [globalFilter, setGlobalFilter] = useState("")

    const currentTableStyle = tableThemeStyles[themeColor] || tableThemeStyles.blue

    const [data, setData] = useState([
        {
            _id: "1",
            name: "General Shift",
            startTime: "09:00 AM",
            endTime: "06:00 PM",
            breakDuration: "60 Mins",
            graceTime: "15 Mins",
            status: "Active",
            employeesCount: 124,
            icon: Sun
        },
        {
            _id: "2",
            name: "Night Shift",
            startTime: "09:00 PM",
            endTime: "06:00 AM",
            breakDuration: "45 Mins",
            graceTime: "30 Mins",
            status: "Active",
            employeesCount: 45,
            icon: Moon
        },
        {
            _id: "3",
            name: "Morning Shift",
            startTime: "06:00 AM",
            endTime: "03:00 PM",
            breakDuration: "30 Mins",
            graceTime: "10 Mins",
            status: "Inactive",
            employeesCount: 0,
            icon: Clock
        }
    ])

    const handleDelete = (id) => {
        setData(prev => prev.filter(item => item._id !== id))
    }

    const handleEdit = (updatedShift) => {
        setData(prev => prev.map(item => item._id === updatedShift._id ? updatedShift : item))
    }

    const columns = useMemo(() => [
        {
            accessorKey: "name",
            header: "Shift Name",
            cell: ({ row }) => (
                <div className="flex items-center gap-3 pl-4">
                    <div className={`p-2 rounded-lg bg-slate-100 text-blue-600`}>
                        <row.original.icon className="w-5 h-5" />
                    </div>
                    <div className="font-semibold text-gray-700">
                        {row.original.name}
                    </div>
                </div>
            ),
        },
        {
            accessorKey: "startTime",
            header: "Start Time",
            cell: ({ row }) => (
                <div className="font-medium text-gray-600">{row.original.startTime}</div>
            ),
        },
        {
            accessorKey: "endTime",
            header: "End Time",
            cell: ({ row }) => (
                <div className="font-medium text-gray-600">{row.original.endTime}</div>
            ),
        },
        {
            accessorKey: "breakDuration",
            header: "Break",
            cell: ({ row }) => (
                <div className="text-gray-600">{row.original.breakDuration}</div>
            ),
        },
        {
            accessorKey: "graceTime",
            header: "Grace Time",
            cell: ({ row }) => (
                <div className="text-gray-600">{row.original.graceTime}</div>
            ),
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => (
                <span className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${row.original.status === 'Active'
                    ? 'bg-green-100 text-green-700 border border-green-300'
                    : 'bg-red-100 text-red-700 border border-red-300'
                    }`}>
                    {row.original.status}
                </span>
            ),
        },
        {
            accessorKey: "employeesCount",
            header: "Assigned Users",
            cell: ({ row }) => (
                <div className="font-bold text-gray-700">
                    {row.original.employeesCount} Employees
                </div>
            ),
        },
        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="flex justify-center items-center gap-2">
                    <EditShiftDialogBox
                        shiftData={row.original}
                        onEdit={handleEdit}
                        icon={<Pencil className="w-4 h-4" />}
                        buttonClass="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                    />
                    <DeleteShiftDialogBox
                        shiftData={row.original}
                        onDelete={handleDelete}
                        icon={<Trash2 className="w-4 h-4" />}
                        buttonClass="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                    />
                </div>
            ),
        },
    ], [])

    const [sorting, setSorting] = useState([])
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })

    const filteredData = useMemo(() => {
        return data.filter(item =>
            item.name.toLowerCase().includes(globalFilter.toLowerCase())
        )
    }, [data, globalFilter])

    const table = useReactTable({
        data: filteredData,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        onSortingChange: setSorting,
        onPaginationChange: setPagination,
        state: {
            sorting,
            pagination,
        },
    })

    return (
        <div className="w-full mx-auto my-10 mt-2 flex flex-col gap-5 h-[94%] px-1 md:px-0">
            {/* Table Section */}
            <div className="employees-data overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-white">
                <div className="flex flex-col gap-4">
                    <Card className="overflow-hidden border-0 shadow-none">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    {table.getHeaderGroups().map(headerGroup => (
                                        <TableRow key={headerGroup.id} className={`bg-gradient-to-r ${currentTableStyle.headerGradient}`}>
                                            {headerGroup.headers.map(header => (
                                                <TableHead
                                                    key={header.id}
                                                    className={`font-bold text-gray-800 text-center cursor-pointer transition-colors ${currentTableStyle.headerHover}`}
                                                    onClick={header.column.getCanSort() ? header.column.getToggleSortingHandler() : undefined}
                                                >
                                                    <div className="flex items-center justify-center gap-2">
                                                        {flexRender(
                                                            header.column.columnDef.header,
                                                            header.getContext()
                                                        )}
                                                        {header.column.getIsSorted() && (
                                                            <span className={`font-bold ${currentTableStyle.sortIcon}`}>
                                                                {header.column.getIsSorted() === "asc" ? "↑" : "↓"}
                                                            </span>
                                                        )}
                                                    </div>
                                                </TableHead>
                                            ))}
                                        </TableRow>
                                    ))}
                                </TableHeader>
                                <TableBody>
                                    {table.getRowModel().rows.length ? (
                                        table.getRowModel().rows.map(row => (
                                            <TableRow key={row.id} className={`transition-colors ${currentTableStyle.rowHover}`}>
                                                {row.getVisibleCells().map(cell => (
                                                    <TableCell key={cell.id} className="text-center py-4">
                                                        {flexRender(
                                                            cell.column.columnDef.cell,
                                                            cell.getContext()
                                                        )}
                                                    </TableCell>
                                                ))}
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={columns.length} className="text-center h-24 text-gray-500">
                                                No shifts found.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
