import { useMemo, useState } from "react"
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
import { UserCog, Eye, Pencil, Trash2 } from "lucide-react"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { EmployeeDetailsDialogBox, EditEmployeeDialogBox, DeleteEmployeeDialogBox, PermissionDialogBox } from "./dialogboxes"
import { tableThemeStyles } from "../../../utils/themeStyles.js"
import PermissionPage from "../../../pages/HumanResources/Dashboard Childs/PermissionPage.jsx"
import { useNavigate } from "react-router-dom"

export const EmployeesTable = ({ data, globalFilter, departmentFilter, verificationFilter, themeColor = "blue" }) => {
    const [sorting, setSorting] = useState([])
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })

    const currentStyle = tableThemeStyles[themeColor] || tableThemeStyles.blue

    const navigate = useNavigate()

    const handlePermission = (id) => {
        navigate(`/HR/permission/${id}`)

    }

    const columns = useMemo(() => [
        {
            accessorKey: "employeeId",
            header: "ID",
            cell: ({ row }) => (
                <div className={`font-semibold ${currentStyle.cellText}`}>
                    {row.original.employeeId || row.original._id?.slice(-6).toUpperCase()}
                </div>
            ),
            enableSorting: true,
        },
        {
            accessorKey: "fullname",
            header: "Full Name",
            cell: ({ row }) => `${row.original.firstname} ${row.original.lastname}`,
            enableSorting: true,
        },
        {
            accessorKey: "email",
            header: "Email",
            cell: ({ row }) => (
                <div className="min-[250px]:hidden sm:block">{row.original.email}</div>
            ),
            enableSorting: true,
        },
        {
            accessorKey: "department",
            header: "Department",
            cell: ({ row }) => (
                <div className="min-[250px]:hidden md:block">
                    {row.original.department?.name || "Not Specified"}
                </div>
            ),
            enableSorting: true,
            sortingFn: (rowA, rowB) => {
                const deptA = rowA.original.department?.name || "Not Specified"
                const deptB = rowB.original.department?.name || "Not Specified"
                return deptA.localeCompare(deptB)
            },
        },
        {
            accessorKey: "contactnumber",
            header: "Contact Number",
            cell: ({ row }) => (
                <div className="min-[250px]:hidden lg:block">{row.original.contactnumber}</div>
            ),
            enableSorting: false,
        },
        {
            accessorKey: "isverified",
            header: "Email Status",
            cell: ({ row }) => (
                <span className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${row.original.isverified
                    ? 'bg-green-100 text-green-700 border border-green-300'
                    : 'bg-amber-100 text-amber-700 border border-amber-300'
                    }`}>
                    {row.original.isverified ? "✓ Verified" : "⚠ Not Verified"}
                </span>
            ),
            enableSorting: true,
        },
        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="flex justify-center items-center gap-1 xl:gap-2">
                    {/* <EmployeeDetailsDialogBox
                        EmployeeID={row.original._id}
                        icon={<Eye className="w-4 h-4" />}
                        buttonClass={`${currentStyle.viewBtn} hover:text-white`}
                    /> */}
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <span className="inline-block" tabIndex={0}>
                                    <EditEmployeeDialogBox
                                        EmployeeID={row.original._id}
                                        icon={<Pencil className="w-4 h-4" />}
                                        buttonClass="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                                    />
                                </span>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Edit Employee</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>

                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <span className="inline-block" tabIndex={0}>
                                    <DeleteEmployeeDialogBox
                                        EmployeeID={row.original._id}
                                        icon={<Trash2 className="w-4 h-4" />}
                                        buttonClass="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                                    />
                                </span>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Delete Employee</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>

                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button
                                    className="btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                                    onClick={() => handlePermission(row.original._id)}
                                >
                                    <UserCog className="w-4 h-4" />
                                </button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Permissions</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>

                </div>
            ),
        },
    ], [currentStyle])

    const filteredData = useMemo(() => {
        if (!data) return []
        return data.filter(employee => {
            const employeeId = employee.employeeId || employee._id?.slice(-6).toUpperCase() || ""

            const matchesSearch = !globalFilter ||
                employee.firstname.toLowerCase().includes(globalFilter.toLowerCase()) ||
                employee.lastname.toLowerCase().includes(globalFilter.toLowerCase()) ||
                employee.email.toLowerCase().includes(globalFilter.toLowerCase()) ||
                employee.contactnumber.includes(globalFilter) ||
                employeeId.toLowerCase().includes(globalFilter.toLowerCase()) ||
                employee._id.toLowerCase().includes(globalFilter.toLowerCase())

            const matchesDepartment = departmentFilter === "all" ||
                (!departmentFilter) ||
                (departmentFilter === "unassigned" && !employee.department) ||
                (employee.department?._id === departmentFilter)

            const matchesVerification = !verificationFilter ||
                verificationFilter === "all" ||
                (verificationFilter === "verified" && employee.isverified) ||
                (verificationFilter === "not-verified" && !employee.isverified)

            return matchesSearch && matchesDepartment && matchesVerification
        })
    }, [data, globalFilter, departmentFilter, verificationFilter])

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
        <div className="flex flex-col gap-4">
            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            {table.getHeaderGroups().map(headerGroup => (
                                <TableRow key={headerGroup.id} className={`bg-gradient-to-r ${currentStyle.headerGradient}`}>
                                    {headerGroup.headers.map(header => (
                                        <TableHead
                                            key={header.id}
                                            className={`font-bold text-gray-800 text-center cursor-pointer transition-colors ${currentStyle.headerHover}`}
                                            onClick={header.column.getCanSort() ? header.column.getToggleSortingHandler() : undefined}
                                        >
                                            <div className="flex items-center justify-center gap-2">
                                                {flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                                {header.column.getIsSorted() && (
                                                    <span className={`font-bold ${currentStyle.sortIcon}`}>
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
                                    <TableRow key={row.id} className={`transition-colors ${currentStyle.rowHover}`}>
                                        {row.getVisibleCells().map(cell => (
                                            <TableCell key={cell.id} className="text-center">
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
                                        No employees found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </Card>

            <div className="flex min-[250px]:flex-col md:flex-row items-center justify-between px-2 gap-2">
                <div className={`text-sm font-semibold px-3 py-1.5 rounded-lg border ${currentStyle.infoBox}`}>
                    Showing {filteredData.length > 0 ? table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1 : 0} to{" "}
                    {Math.min(
                        (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                        filteredData.length
                    )}{" "}
                    of <span className={currentStyle.infoBoxHighlight}>{filteredData.length}</span> employees
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.setPageIndex(0)}
                        disabled={!table.getCanPreviousPage()}
                        className={`border-2 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm ${currentStyle.paginationButton}`}
                    >
                        First
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                        className={`border-2 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm ${currentStyle.paginationButton}`}
                    >
                        Prev
                    </Button>
                    <span className={`flex items-center gap-1 px-3 min-[250px]:text-xs sm:text-sm rounded-lg border ${currentStyle.pageBadge}`}>
                        <span>Page</span>
                        <strong className={currentStyle.pageBadgeHighlight}>
                            {table.getPageCount() > 0 ? table.getState().pagination.pageIndex + 1 : 0}
                        </strong>
                        <span>of</span>
                        <strong className={currentStyle.pageBadgeHighlight}>{table.getPageCount()}</strong>
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                        className={`border-2 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm ${currentStyle.paginationButton}`}
                    >
                        Next
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                        disabled={!table.getCanNextPage()}
                        className={`border-2 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm ${currentStyle.paginationButton}`}
                    >
                        Last
                    </Button>
                </div>
            </div>
        </div>
    )
}
