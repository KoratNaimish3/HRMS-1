import { useMemo } from "react";
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
} from "@tanstack/react-table";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, XCircle } from "lucide-react";

// import { EditProjectDialogBox } from "./ProjectDialog";
// import { DeleteProjectDialogBox } from "./ProjectDialog";

import { tableThemeStyles } from "../../../utils/themeStyles.js";
import { DeleteProjectDialogBox, EditProjectDialogBox } from "./ProjectMasterDialog.jsx";

export const ProjectMasterTable = ({
    data = [],
    pagination,
    onPageChange,
    onSortChange,
    sortBy,
    sortOrder,
    themeColor = "blue"
}) => {

    const {
        currentPage = 1,
        limit = 10,
        totalPages = 1,
    } = pagination || {};

    console.log("data", data)

    const currentStyle = tableThemeStyles[themeColor] || tableThemeStyles.blue;

    const columns = useMemo(() => [

        {
            header: "ID",
            cell: ({ row }) => (
                <span className="font-semibold text-blue-700">
                    {((currentPage - 1) * limit) + row.index + 1}
                </span>
            ),
        },

        {
            header: "Project Name",
            accessorKey: "name",
            cell: ({ row }) => (
                <span className="font-semibold text-gray-800">
                    {row.original.name}
                </span>
            ),
        },

        {
            header: "Description",
            accessorKey: "description",
            cell: ({ row }) => (
                <span className="font-semibold text-gray-800">
                    {row.original.description}
                </span>
            ),
        },

        {
            header: "Resource Allocation",
            cell: ({ row }) => (
                <span className="font-semibold text-gray-800">
                    {row.original.resources.map((resource) => (
                        <div className="mb-2">
                            {resource.resource.firstname + " " + resource.resource.lastname} - {resource.availability} - {resource.times}
                        </div>
                    ))
                    }
                </span>
            ),
        },


        {
            header: "Status",
            accessorKey: "status",
            cell: ({ row }) => (
                <Badge
                    variant={row.original.status === "Active" ? "default" : "secondary"}
                >
                    {row.original.status}
                </Badge>
            )
        },

        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="flex justify-center gap-2">

                    <EditProjectDialogBox
                        projectID={row.original._id}
                        icon={<Pencil className="w-4 h-4" />}
                        buttonClass="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                    />

                    <DeleteProjectDialogBox
                        projectID={row.original._id}
                        projectName={row.original.name}
                        icon={<XCircle className="w-4 h-4" />}
                        buttonClass="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                    />

                </div>
            ),
        },

    ], [currentPage, limit]);

    const table = useReactTable({
        data: data ?? [],
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    if (!Array.isArray(data)) {
        return (
            <Card className="p-6 text-center text-gray-500">
                Loading projects...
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
                                <TableRow key={headerGroup.id} className={`bg-gradient-to-r ${currentStyle.headerGradient}`}>
                                    {headerGroup.headers.map(header => (
                                        <TableHead
                                            key={header.id}
                                            className="text-center cursor-pointer"
                                            onClick={() => {
                                                const field =
                                                    header.column.columnDef.accessorKey ||
                                                    header.column.columnDef.id;

                                                if (!field) return;
                                                onSortChange(field);
                                            }}
                                        >
                                            {flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                        </TableHead>
                                    ))}
                                </TableRow>
                            ))}
                        </TableHeader>

                        <TableBody>
                            {table.getRowModel().rows.length ? (
                                table.getRowModel().rows.map(row => (
                                    <TableRow key={row.id}>
                                        {row.getVisibleCells().map(cell => (
                                            <TableCell key={cell.id} className="text-center">
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={columns.length} className="text-center h-24">
                                        No projects found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>

                    </Table>
                </div>
            </Card>

            {/* Pagination same as CityTable */}
            <div className="flex justify-between items-center px-2">
                <div className="text-sm font-semibold">
                    Page {currentPage} of {totalPages}
                </div>

                <div className="flex gap-2">
                    <Button
                        size="sm"
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Prev
                    </Button>

                    <Button
                        size="sm"
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </Button>
                </div>
            </div>

        </div>
    );
};