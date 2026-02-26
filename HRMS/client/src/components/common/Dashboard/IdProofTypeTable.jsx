import { useMemo } from "react";
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
} from "@tanstack/react-table";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { DeleteIdProofTypeDialogBox, EditIdProofTypeDialogBox } from "./IdProofTypeDialog";
import { tableThemeStyles } from "../../../utils/themeStyles.js";


export const IdProofTypeTable = ({
    data = [],
    pagination,
    onPageChange,
    onSortChange,
    sortBy,
    sortOrder,
    themeColor = "blue"
}) => {

    const {
        currentPage,
        limit = 10,
        totalPages = 1,
    } = pagination || {};

    const currentStyle = tableThemeStyles[themeColor] || tableThemeStyles.blue;

    const columns = useMemo(() => [
        {
            header: "ID",
            cell: ({ row }) => (
                <span className={`font-semibold text-${themeColor}-700`}>
                    {((currentPage - 1) * limit) + row.index + 1}
                </span>
            ),
        },
        {
            header: "ID Proof Type",
            accessorKey: "IdProofType",
            cell: ({ row }) => (
                <span className="font-semibold text-gray-800">
                    {row.original.IdProofType}
                </span>
            ),
        },
        {
            header: "Status",
            accessorKey: "active",
            cell: ({ row }) => (
                <span
                    className={`px-3 py-1 rounded-full text-xs font-bold border
                    ${row.original.active
                            ? "bg-green-100 text-green-700 border-green-300"
                            : "bg-red-100 text-red-700 border-red-300"
                        }`}
                >
                    {row.original.active ? "Active" : "Inactive"}
                </span>
            ),
        },
        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="flex justify-center gap-2">
                    <EditIdProofTypeDialogBox
                        idProofTypeID={row.original._id}
                        icon={<Pencil className="w-4 h-4" />}
                        buttonClass={`border-${themeColor}-600 text-${themeColor}-600 hover:bg-${themeColor}-600 hover:text-white`}
                    />
                    <DeleteIdProofTypeDialogBox
                        idProofTypeID={row.original._id}
                        IdProofType={row.original.IdProofType}
                        icon={<Trash2 className="w-4 h-4" />}
                        buttonClass={`border-${themeColor}-600 text-${themeColor}-600 hover:bg-${themeColor}-600 hover:text-white`}
                    />
                </div>
            ),
        },
    ], [themeColor, currentPage, limit]);

    const table = useReactTable({
        data: data ?? [],
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    if (!Array.isArray(data)) {
        return (
            <Card className="p-6 text-center text-gray-500">
                Loading ID Proof Types...
            </Card>
        );
    }

    if (!pagination) {
        return (
            <Card className="p-6 text-center text-gray-500">
                Loading ID Proof Types...
            </Card>
        );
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
                                            className={`font-bold text-gray-800 text-center cursor-pointer transition-colors ${currentStyle.headerHover}`}
                                            onClick={() => {
                                                const field = header.column.columnDef.accessorKey;
                                                if (!field) return;
                                                onSortChange(field);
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
                                    <TableCell
                                        colSpan={columns.length}
                                        className="text-center h-24 text-gray-500"
                                    >
                                        No ID Proof Type found.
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
                    Showing {pagination.totalRecords > 0 ? (currentPage - 1) * limit + 1 : 0} to{" "}
                    {Math.min(currentPage * limit, pagination.totalRecords)}{" "}
                    of <span className={currentStyle.infoBoxHighlight}>{pagination.totalRecords}</span> entries
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(1)}
                        disabled={currentPage === 1}
                        className={`border-2 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm ${currentStyle.paginationButton}`}
                    >
                        First
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`border-2 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm ${currentStyle.paginationButton}`}
                    >
                        Prev
                    </Button>
                    <span className={`flex items-center gap-1 px-3 min-[250px]:text-xs sm:text-sm rounded-lg border ${currentStyle.pageBadge}`}>
                        <span>Page</span>
                        <strong className={currentStyle.pageBadgeHighlight}>
                            {currentPage}
                        </strong>
                        <span>of</span>
                        <strong className={currentStyle.pageBadgeHighlight}>{totalPages}</strong>
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`border-2 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm ${currentStyle.paginationButton}`}
                    >
                        Next
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(totalPages)}
                        disabled={currentPage === totalPages}
                        className={`border-2 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm ${currentStyle.paginationButton}`}
                    >
                        Last
                    </Button>
                </div>
            </div>
        </div>
    );
};
