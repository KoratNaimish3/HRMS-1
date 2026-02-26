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
import { Eye, Pencil, Trash2 } from "lucide-react"

import { DepartmentDetailsDialogBox, EditDepartmentDialogBox, DeleteDepartmentDialogBox } from "./departmentDialogs"
import { tableThemeStyles } from "../../../utils/themeStyles.js"

export const DepartmentsTable = ({ data, globalFilter, themeColor = "blue" }) => {
    const [sorting, setSorting] = useState([])
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })

    const currentStyle = tableThemeStyles[themeColor] || tableThemeStyles.blue

    const columns = useMemo(() => [
        {
            accessorKey: "departmentId",
            header: "ID",
            cell: ({ row }) => (
                <div className={`font-semibold ${currentStyle.cellText}`}>
                    {row.original.departmentId || row.original._id?.slice(-6).toUpperCase()}
                </div>
            ),
            enableSorting: true,
        },
        {
            accessorKey: "name",
            header: "Department Name",
            cell: ({ row }) => (
                <div className="font-semibold">{row.original.name}</div>
            ),
            enableSorting: true,
        },
        {
            accessorKey: "description",
            header: "Description",
            cell: ({ row }) => (
                <div className="min-[250px]:hidden md:block text-gray-700">
                    {row.original.description || "No description"}
                </div>
            ),
            enableSorting: false,
        },
        {
            accessorKey: "employees",
            header: "Employees",
            cell: ({ row }) => (
                <div className="flex items-center justify-center">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold border shadow-sm ${currentStyle.pageBadge}`}>
                        {row.original.employees?.length || 0} {row.original.employees?.length === 1 ? 'Employee' : 'Employees'}
                    </span>
                </div>
            ),
            enableSorting: true,
            sortingFn: (rowA, rowB) => {
                const countA = rowA.original.employees?.length || 0
                const countB = rowB.original.employees?.length || 0
                return countA - countB
            },
        },
        {
            accessorKey: "notice",
            header: "Notices",
            cell: ({ row }) => (
                <div className="flex items-center justify-center min-[250px]:hidden lg:flex">
                    <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-purple-100 text-purple-700 border border-purple-300 shadow-sm">
                        {row.original.notice?.length || 0} {row.original.notice?.length === 1 ? 'Notice' : 'Notices'}
                    </span>
                </div>
            ),
            enableSorting: true,
            sortingFn: (rowA, rowB) => {
                const countA = rowA.original.notice?.length || 0
                const countB = rowB.original.notice?.length || 0
                return countA - countB
            },
        },
        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="flex justify-center items-center gap-1 xl:gap-2">
                    <DepartmentDetailsDialogBox
                        DepartmentID={row.original._id}
                        icon={<Eye className="w-4 h-4" />}
                        buttonClass={`${currentStyle.viewBtn} hover:text-white`}
                    />
                    <EditDepartmentDialogBox
                        DepartmentID={row.original._id}
                        icon={<Pencil className="w-4 h-4" />}
                        buttonClass="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                    />
                    <DeleteDepartmentDialogBox
                        DepartmentID={row.original._id}
                        DepartmentName={row.original.name}
                        icon={<Trash2 className="w-4 h-4" />}
                        buttonClass="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                    />
                </div>
            ),
        },
    ], [currentStyle])

    const filteredData = useMemo(() => {
        if (!data) return []

        return data.filter(department => {
            const departmentId = department.departmentId || department._id?.slice(-6).toUpperCase() || ""

            const matchesSearch = !globalFilter ||
                department.name.toLowerCase().includes(globalFilter.toLowerCase()) ||
                (department.description && department.description.toLowerCase().includes(globalFilter.toLowerCase())) ||
                departmentId.toLowerCase().includes(globalFilter.toLowerCase()) ||
                department._id.toLowerCase().includes(globalFilter.toLowerCase())

            return matchesSearch
        })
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
                                        No departments found.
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
                    of <span className={currentStyle.infoBoxHighlight}>{filteredData.length}</span> departments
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
