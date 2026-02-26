import { useMemo } from "react"
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2 } from "lucide-react"

import { tableThemeStyles } from "../../../utils/themeStyles.js"
import { DeleteLeaveBalanceDialogBox, EditLeaveBalanceDialogBox } from "./LeaveBalanceDialog.jsx"
import { capitalizeWords } from "../../../utils/capitalizeWords.js"


export const LeaveBalanceTable = ({
    data = [],
    pagination,
    onPageChange,
    onSortChange,
    sortBy,
    sortOrder,
    themeColor = "blue",
}) => {
    console.log("data", data)

    const {
        currentPage,
        limit = 10,
        totalPages = 1,
        totalRecords = 0,
    } = pagination || {}

    const currentStyle =
        tableThemeStyles[themeColor] || tableThemeStyles.blue

    const columns = useMemo(() => [
        {
            header: "ID",
            cell: ({ row }) => (
                <span className="font-semibold text-indigo-700">
                    {((currentPage - 1) * limit) + row.index + 1}
                </span>
            ),
        },
        {
            header: "Year",
            accessorKey: "year",
            enableSorting: true,
            cell: ({ row }) => (
                <span className="font-semibold text-gray-800">
                    {row.original.year}
                </span>
            ),
        },
        {
            header: "Leave Balances",
            cell: ({ row }) => (
                <div className="grid grid-cols-2 gap-1 text-sm text-gray-700">
                    {row.original.leaveBalances?.length ? (
                        row.original.leaveBalances.map((lb, i) => (
                            <span key={i}>
                                <strong>
                                    {capitalizeWords(lb.leaveId?.leaveTypeName || "N/A")}
                                </strong>{" "}
                                : {lb.balance}
                            </span>
                        ))
                    ) : (
                        <span>-</span>
                    )}
                </div>
            ),
        },
        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="flex justify-center gap-2">
                    <EditLeaveBalanceDialogBox
                        leaveBalanceID={row.original._id}
                        icon={<Pencil className="w-4 h-4" />}
                        buttonClass="border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white"
                    />
                    <DeleteLeaveBalanceDialogBox
                        leaveBalanceID={row.original._id}
                        year={row.original.year}
                        icon={<Trash2 className="w-4 h-4" />}
                        buttonClass="border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white"
                    />
                </div>
            ),
        },
    ], [currentPage, limit])

    const table = useReactTable({
        data: data ?? [],
        columns,
        getCoreRowModel: getCoreRowModel(),
    })

    if (!pagination) {
        return (
            <Card className="p-6 text-center text-gray-500">
                Loading Leave Balance...
            </Card>
        )
    }

    return (
        <div className="flex flex-col gap-4">
            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            {table.getHeaderGroups().map(headerGroup => (
                                <TableRow
                                    key={headerGroup.id}
                                    className={`bg-gradient-to-r ${currentStyle.headerGradient}`}
                                >
                                    {headerGroup.headers.map(header => (
                                        <TableHead
                                            key={header.id}
                                            className={`font-bold text-center cursor-pointer ${currentStyle.headerHover}`}
                                            onClick={() => {
                                                const field =
                                                    header.column.columnDef.accessorKey
                                                if (!field) return
                                                onSortChange(field)
                                            }}
                                        >
                                            <div className="flex items-center justify-center gap-2">
                                                {flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                                {sortBy === header.column.columnDef.accessorKey && (
                                                    <span>
                                                        {sortOrder === "asc" ? "↑" : "↓"}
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
                                    <TableRow
                                        key={row.id}
                                        className={`transition-colors ${currentStyle.rowHover}`}
                                    >
                                        {row.getVisibleCells().map(cell => (
                                            <TableCell
                                                key={cell.id}
                                                className="text-center"
                                            >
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
                                    <TableCell
                                        colSpan={columns.length}
                                        className="text-center h-24 text-gray-500"
                                    >
                                        No Leave Balance found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </Card>

            {/* Pagination */}
            <div className="flex min-[250px]:flex-col md:flex-row items-center justify-between px-2 gap-2">
                <div className={`text-sm font-semibold px-3 py-1.5 rounded-lg border ${currentStyle.infoBox}`}>
                    Showing {totalRecords > 0 ? (currentPage - 1) * limit + 1 : 0} to{" "}
                    {Math.min(currentPage * limit, totalRecords)} of{" "}
                    <span className={currentStyle.infoBoxHighlight}>
                        {totalRecords}
                    </span>{" "}
                    entries
                </div>

                <div className="flex gap-2">
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onPageChange(1)}
                        disabled={currentPage === 1}
                    >
                        First
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Prev
                    </Button>
                    <span className={`px-3 py-1 rounded-lg border ${currentStyle.pageBadge}`}>
                        Page <strong>{currentPage}</strong> of{" "}
                        <strong>{totalPages}</strong>
                    </span>
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onPageChange(totalPages)}
                        disabled={currentPage === totalPages}
                    >
                        Last
                    </Button>
                </div>
            </div>
        </div>
    )
}
