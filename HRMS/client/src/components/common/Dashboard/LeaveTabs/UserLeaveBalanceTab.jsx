import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Wallet, Eye } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { HandleGetUsedLeave, HandleGetChildUsers, HandleGetLeaveHistory } from "../../../../redux/Thunks/LeaveThunk"

export const UserLeaveBalanceTab = () => {
    const dispatch = useDispatch()
    const HRState = useSelector((state) => state.HRReducer);

    const [selectedLeaveType, setSelectedLeaveType] = useState(null)
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false)
    const [leaveBalances, setLeaveBalances] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    const [childUsers, setChildUsers] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState("");

    const [leaveHistory, setLeaveHistory] = useState([])
    const [historyLoading, setHistoryLoading] = useState(false)

    const selectedLeaveName = leaveBalances.find(
        l => l.typeId === selectedLeaveType
    )?.type;

    // Fetch leave balances from API (HandleGetUsedLeave)
    useEffect(() => {
        let cancelled = false

        const fetchBalances = async () => {
            try {
                setIsLoading(true)

                // Get current logged-in HR user from localStorage
                const employeeId = selectedUserId;
                if (!employeeId || cancelled) {
                    if (!cancelled) setIsLoading(false)
                    return
                }

                const result = await dispatch(
                    HandleGetUsedLeave({ apiroute: "GETUSEDLEAVE", employeeId })
                ).unwrap()

                if (cancelled) return

                if (result?.success && Array.isArray(result.data)) {
                    const mapped = result.data.map((item) => ({
                        typeId: item.typeId,
                        type: item.type, // ✅ FIXED
                        total: item.total ?? 0,
                        available: item.available ?? 0,
                    }));
                    setLeaveBalances(mapped)
                } else {
                    setLeaveBalances([])
                }
            } catch (error) {
                if (!cancelled) {
                    console.error("Error fetching leave balance:", error)
                    setLeaveBalances([])
                }
            } finally {
                if (!cancelled) {
                    setIsLoading(false)
                }
            }
        }

        fetchBalances()

        return () => {
            cancelled = true
        }
        // Re-run when HR authentication state changes (e.g., after login)
    }, [dispatch, selectedUserId])


    const handleLeaveBoxClick = async (leaveId) => {
        try {
            setSelectedLeaveType(leaveId)
            setIsHistoryModalOpen(true)
            setHistoryLoading(true)

            const result = await dispatch(

                HandleGetLeaveHistory({
                    apiroute: "GETLEAVEHISTORY",
                    query: {
                        employeeId: selectedUserId,
                        leaveType: leaveId
                    },
                })
            ).unwrap()

            if (result?.success) {
                setLeaveHistory(result.data || [])
            } else {
                setLeaveHistory([])
            }
        } catch (error) {
            console.error("Error fetching leave history:", error)
            setLeaveHistory([])
        } finally {
            setHistoryLoading(false)
        }
    }

    const getStatusBadgeColor = (status) => {
        switch (status.toLowerCase()) {
            case "pending":
                return "bg-yellow-100 text-yellow-800 border-yellow-300"
            case "approved":
                return "bg-green-100 text-green-800 border-green-300"
            case "declined":
                return "bg-red-100 text-red-800 border-red-300"
            default:
                return "bg-gray-100 text-gray-800 border-gray-300"
        }
    }

    useEffect(() => {
        const fetchChildUsers = async () => {
            try {
                const result = await dispatch(
                    HandleGetChildUsers({ apiroute: "GETCHILDUSERS" })
                ).unwrap();

                if (result?.success) {
                    setChildUsers(result.data || []);
                }
            } catch (error) {
                console.error("Error fetching child users:", error);
            }
        };

        fetchChildUsers();
    }, [dispatch]);

    return (
        <div className="my-leave-balance-content">
            <div className="mb-2 flex flex-col sm:flex-row justify-between sm:items-start gap-2">
                <h2 className="text-[18px] font-bold text-gray-800 flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-blue-700" />
                    User Leave Balance
                </h2>
                <div className="flex items-end gap-3 bg-slate-50 p-1 rounded-lg border border-slate-200 shadow-sm w-max">
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-slate-700 ml-1">Select user</label>
                        <div className="relative group">
                            <select
                                value={selectedUserId}
                                onChange={(e) => setSelectedUserId(e.target.value)}
                                className="px-3 py-1.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-slate-600 hover:border-slate-300 cursor-pointer"
                            >
                                <option value="">--- Select ---</option>

                                {childUsers.map((user) => (
                                    <option key={user._id} value={user._id}>
                                        {user.firstname} {user.lastname}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Leave Balance Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {isLoading ? (
                    <Card className="col-span-full p-6 text-center text-gray-500">
                        Loading leave balances...
                    </Card>
                ) : leaveBalances.length > 0 ? (
                    leaveBalances.map((leave, index) => (
                        <Card
                            key={leave.typeId || index}
                            className="group hover:shadow-xl transition-all relative"
                        >
                            {/* View Icon Button - Top Right Corner */}
                            <button
                                onClick={() => handleLeaveBoxClick(leave.typeId)}
                                className="absolute top-3 right-3 bg-blue-700 hover:bg-blue-800 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-300 z-10"
                                title="View History"
                            >
                                <Eye className="w-4 h-4" />
                            </button>

                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm font-semibold text-gray-700">
                                    {leave.type}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-1 relative z-10">
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-gray-600">Total:</span>
                                        <span className="text-lg font-bold text-gray-800">{leave.total}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-gray-600">Available:</span>
                                        <span className="text-lg font-bold text-blue-700">{leave.available}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <Card className="col-span-full p-6 text-center text-gray-500">
                        No leave balances found.
                    </Card>
                )}
            </div>

            {/* History Modal */}
            <Dialog open={isHistoryModalOpen} onOpenChange={setIsHistoryModalOpen}>
                <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-blue-700">
                            {selectedLeaveName || "Leave"} History
                        </DialogTitle>
                    </DialogHeader>

                    <div className="mt-4">
                        {historyLoading ? (
                            <div className="text-center py-10 text-gray-500">
                                Loading history...
                            </div>
                        ) : leaveHistory.length > 0 ? (
                            <div className="rounded-lg border overflow-hidden">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-gray-50">
                                            <TableHead>Title</TableHead>
                                            <TableHead>Created At</TableHead>
                                            <TableHead>Start Date</TableHead>
                                            <TableHead>End Date</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Approver Manager</TableHead>
                                            <TableHead>Approver HR</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {leaveHistory.map((record, index) => (
                                            <TableRow key={index}>
                                                <TableCell>{record.title}</TableCell>
                                                <TableCell>
                                                    {new Date(record.createdAt).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell>
                                                    {new Date(record.startDate).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell>
                                                    {new Date(record.endDate).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge className={`${getStatusBadgeColor(record.status)} border`}>
                                                        {record.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>{record.approverManager}</TableCell>
                                                <TableCell>{record.approverHR}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        ) : (
                            <div className="text-center py-12 bg-gray-50 rounded-lg">
                                No history found
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
