import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Bell, User, Users } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export const DataTable = ({ noticedata }) => {
    console.log("This is notice data", noticedata)
    const Notices = []

    if (noticedata) {
        for (let index = 0; index < noticedata.notices.length; index++) {
            console.log("This is notice data", noticedata.notices)
            Notices.push(
                {
                    noticeID: index + 1,
                    noticeTitle: noticedata.notices[index].title,
                    noticeAudience: noticedata.notices[index].audience,
                    noticeCreatedBy: `${noticedata.notices[index].createdby["firstname"]} ${noticedata.notices[index].createdby["lastname"]}`,
                }
            )
        }
    }

    console.log("Notice array", Notices)

    return (
        <div className="notices-container flex flex-col h-full group">
            {/* Main Card */}
            <Card className="mx-0 bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden relative border-0 flex flex-col h-full">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>

                <CardHeader className="relative pb-3">
                    {/* Header Section with Icon */}
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl shadow-lg">
                                <Bell className="w-6 h-6 text-white" strokeWidth={2.5} />
                            </div>
                            <div>
                                <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                                    Recent Notices
                                </h1>
                                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    Latest announcements
                                </p>
                            </div>
                        </div>
                        {Notices.length > 0 && (
                            <div className="bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded-full">
                                <span className="text-xs md:text-sm font-semibold text-blue-700 dark:text-blue-300">
                                    {Notices.length} {Notices.length === 1 ? 'Notice' : 'Notices'}
                                </span>
                            </div>
                        )}
                    </div>
                </CardHeader>

                <CardContent className="relative overflow-auto flex-1 px-0">
                    <Table>
                        <TableHeader className="sticky top-0 bg-gray-50 dark:bg-gray-900 z-10">
                            <TableRow className="border-b border-gray-200 dark:border-gray-700">
                                <TableHead className="w-[80px] font-bold text-gray-700 dark:text-gray-300">ID</TableHead>
                                <TableHead className="font-bold text-gray-700 dark:text-gray-300">Title</TableHead>
                                <TableHead className="font-bold text-gray-700 dark:text-gray-300">Audience</TableHead>
                                <TableHead className="text-right font-bold text-gray-700 dark:text-gray-300">Created By</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {Notices.length > 0 ? (
                                Notices.map((Notice) => (
                                    <TableRow
                                        key={Notice.noticeID}
                                        className="hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors duration-200 border-b border-gray-100 dark:border-gray-800"
                                    >
                                        <TableCell className="font-semibold text-gray-900 dark:text-gray-100">
                                            #{Notice.noticeID}
                                        </TableCell>
                                        <TableCell className="font-medium text-gray-800 dark:text-gray-200">
                                            {Notice.noticeTitle}
                                        </TableCell>
                                        <TableCell>
                                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
                                                {Notice.noticeAudience === 'All' || Notice.noticeAudience === 'all' ? (
                                                    <Users className="w-3 h-3" />
                                                ) : (
                                                    <User className="w-3 h-3" />
                                                )}
                                                <span>{Notice.noticeAudience}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right text-gray-700 dark:text-gray-300 font-medium">
                                            {Notice.noticeCreatedBy}
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center py-12">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-full">
                                                <Bell className="w-8 h-8 text-gray-400" strokeWidth={1.5} />
                                            </div>
                                            <div>
                                                <p className="text-gray-600 dark:text-gray-400 font-medium">No notices available</p>
                                                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Check back later for updates</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
