import { useState } from "react"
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
import { tableThemeStyles } from "../../../utils/themeStyles.js"

export const ReusableTable = ({ data, columns, themeColor = "blue", tableClassName = "border border-slate-200" }) => {
    const [sorting, setSorting] = useState([])
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })

    const currentStyle = tableThemeStyles[themeColor] || tableThemeStyles.blue

    const table = useReactTable({
        data,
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
                    <Table className={tableClassName}>
                        <TableHeader>
                            {table.getHeaderGroups().map(headerGroup => (
                                <TableRow key={headerGroup.id} className={`bg-gradient-to-r ${currentStyle.headerGradient}`}>
                                    {headerGroup.headers.map(header => (
                                        <TableHead
                                            key={header.id}
                                            className={`h-auto p-2 font-bold text-[12px] uppercase text-gray-800 ${header.column.columnDef.meta?.headerAlign === 'left' ? 'text-left' : 'text-center'} cursor-pointer transition-colors border-r border-slate-200 last:border-r-0 ${currentStyle.headerHover}`}
                                            onClick={header.column.getCanSort() ? header.column.getToggleSortingHandler() : undefined}
                                        >
                                            <div className={`flex items-center ${header.column.columnDef.meta?.headerAlign === 'left' ? 'justify-start' : 'justify-center'} gap-2`}>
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
                                    <TableRow key={row.id} className={`h-auto transition-colors border-b border-slate-100 ${currentStyle.rowHover}`}>
                                        {row.getVisibleCells().map(cell => (
                                            <TableCell key={cell.id} className={`${cell.column.columnDef.meta?.headerAlign === 'left' ? 'text-left pl-4' : 'text-center'} p-2 border-r border-slate-200 last:border-r-0 text-[13px]`}>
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
                                        No entries found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </Card>

            <div className="flex min-[250px]:flex-col md:flex-row items-center justify-between px-0 gap-2">
                <div className={`text-sm font-semibold px-3 py-1.5 rounded-lg border ${currentStyle.infoBox}`}>
                    Showing {data.length > 0 ? table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1 : 0} to{" "}
                    {Math.min(
                        (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                        data.length
                    )}{" "}
                    of <span className={currentStyle.infoBoxHighlight}>{data.length}</span> entries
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
