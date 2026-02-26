import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, User, Building2, FileText, Image, Book, Download, X, ArrowRight } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { HandleGetMyLeaves } from "../../../../redux/Thunks/LeaveThunk"
import { formatDateForInput } from "../../../../utils/Date"
import { useToast } from "../../../../hooks/use-toast"
import { getUserSession } from "../../../../utils/userStorage"
import { ReRequestLeaveDialog } from "../../../../components/common/Dashboard/ReRequestLeaveDialog"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog"

export const MyLeaveRequestTab = ({ themeColor = "blue" }) => {
    const themeIconColors = {
        red: "text-red-700",
        orange: "text-orange-700",
        yellow: "text-yellow-700",
        green: "text-green-700",
        blue: "text-blue-700",
        indigo: "text-indigo-700",
        violet: "text-violet-700",
    }
    const currentIconColor = themeIconColors[themeColor] || themeIconColors.blue
    const [activeSubTab, setActiveSubTab] = useState("all")

    const subTabs = [
        { id: "all", label: "All Request" },
        { id: "pending", label: "Pending" },
        { id: "approved", label: "Approved" },
        { id: "declined", label: "Declined" }
    ]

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

    const getTabButtonColor = (tabId, isActive) => {
        if (!isActive) {
            return "text-gray-600 hover:text-blue-700 bg-white hover:bg-gray-50"
        }

        switch (tabId) {
            case "all":
                return "bg-blue-100 text-blue-800 hover:bg-blue-200 border border-blue-300"
            case "pending":
                return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border border-yellow-300"
            case "approved":
                return "bg-green-100 text-green-800 hover:bg-green-200 border border-green-300"
            case "declined":
                return "bg-red-100 text-red-800 hover:bg-red-200 border border-red-300"
            default:
                return "bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-300"
        }
    }

    // ------------------------------------
    const userData = getUserSession();
    const employeeId = userData?.id;
    const HRLeaveData = useSelector((state) => state.LeaveReducer)
    const dispatch = useDispatch()
    const { toast } = useToast()

    const [startDate, setStartDate] = useState("")
    const [lastDate, setLastDate] = useState("")
    const [open, setOpen] = useState(false);
    const [selectedLeave, setSelectedLeave] = useState(null);
    const [myLeave, setmyLeave] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [isReRequestOpen, setIsReRequestOpen] = useState(false);

    useEffect(() => {
        let cancelled = false

        const fetchMyLeave = async () => {
            try {
                setIsLoading(true)

                // Get current logged-in HR user from localStorage
                const session = getUserSession();
                const employeeId = session?.id;
                if (!employeeId || cancelled) {
                    if (!cancelled) setIsLoading(false)
                    return
                }

                const result = await dispatch(
                    HandleGetMyLeaves({
                        apiroute: "GETMYLEAVE",
                        employeeId,
                        query: {
                            leaveStatus: activeSubTab !== "all" ? activeSubTab : undefined,
                            startDate,
                            lastDate,
                        },
                    })
                ).unwrap()

                if (cancelled) return

                if (result?.success && Array.isArray(result.data)) {
                    setmyLeave(result.data)
                } else {
                    setmyLeave([])
                }
            } catch (error) {
                if (!cancelled) {
                    console.error("Error fetching leave balance:", error)
                    setmyLeave([])
                }
            } finally {
                if (!cancelled) {
                    setIsLoading(false)
                }
            }
        }

        fetchMyLeave();

        return () => {
            cancelled = true
        }
        // Re-run when HR authentication state changes (e.g., after login)
    }, [dispatch, employeeId, activeSubTab, startDate, lastDate, HRLeaveData?.fetchData])


    //validation for a date
    if (startDate && lastDate) {
        const start = new Date(startDate);
        const end = new Date(lastDate);

        if (start > end) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "Please enter a valid Date range",
            })
            setLastDate("");
        }
    }

    //leave dialog box 
    const handleLeaveDialog = (data) => {
        setSelectedLeave(data);
        setOpen(true);
    };

    const handleDownload = async () => {
        const response = await fetch(
            `http://localhost:4200/upload/Leaves/${selectedLeave?.attachment}`
        );
        const blob = await response.blob();

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = selectedLeave.attachment;
        document.body.appendChild(a);
        a.click();
        a.remove();
    };

    return (
        <div className="my-leave-request-content">
            <div className="mb-2 flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                <h2 className="text-[18px] font-bold text-gray-800 flex items-center gap-2">
                    <FileText className={`w-5 h-5 ${currentIconColor}`} />
                    My Leave Request
                </h2>
                <div className="flex items-end gap-3 bg-slate-50 p-2 rounded-lg border border-slate-200 shadow-sm">
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-slate-700 ml-1">Start Date</label>
                        <div className="relative group">
                            <input
                                type="date"
                                name="startDate"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="px-3 py-1.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-slate-600 hover:border-slate-300 w-fit cursor-pointer"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-slate-700 ml-1">End Date</label>
                        <div className="relative group">
                            <input
                                type="date"
                                name="Lastdate"
                                value={lastDate}
                                onChange={(e) => setLastDate(e.target.value)}
                                className="px-3 py-1.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-slate-600 hover:border-slate-300 w-fit cursor-pointer"
                            />
                        </div>
                    </div>

                    {(startDate || lastDate) && (
                        <div className="h-9 flex items-center mb-[1px]">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => { setStartDate(""); setLastDate(""); }}
                                className="h-8 w-8 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors ml-1"
                                title="Clear Dates"
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        </div>
                    )}

                </div>
            </div>

            {/* Sub Tabs */}
            <div className="sub-tabs flex mb-6 border-b overflow-x-auto pb-2 items-center" >
                <div className="flex gap-2">
                    {subTabs.map((tab) => (
                        <Button
                            key={tab.id}
                            variant="ghost"
                            className={`whitespace-nowrap min-[250px]:text-xs sm:text-sm font-semibold ${getTabButtonColor(tab.id, activeSubTab === tab.id)}`}
                            onClick={() => setActiveSubTab(tab.id)}
                        >
                            {tab.label}
                        </Button>
                    ))}

                </div>
            </div>

            {/* Leave Requests */}
            <div className="leave-requests-list space-y-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4">

                {isLoading ? (
                    <Card className="col-span-full p-6 text-center text-gray-500">
                        Loading leave balances...
                    </Card>
                ) : myLeave?.length > 0 ? (
                    myLeave.map((request) => (
                        <Card
                            key={request._id}
                            className="group hover:shadow-lg transition-all cursor-pointer border-slate-200 hover:border-blue-300"
                            onClick={() => handleLeaveDialog(request)}
                        >
                            <CardHeader className="pb-3">
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <CardTitle className="text-lg font-semibold text-gray-800 mb-2">
                                            {request.subjectTitle}
                                        </CardTitle>
                                        <p className="text-xs text-gray-500 mb-2">
                                            Request ID: {request._id}
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <div className="flex items-center gap-2">
                                            <Badge className={`${getStatusBadgeColor(request.status)} border shadow-sm`}>
                                                {request.status}
                                            </Badge>
                                            <div className="bg-slate-100 p-1.5 rounded-full text-slate-500 group-hover:bg-blue-500 group-hover:text-white hover:shadow-md transition-all duration-300">
                                                <ArrowRight className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <Badge variant="outline" className="w-fit mt-2">
                                    {request?.leaveType?.leaveTypeName}
                                </Badge>
                            </CardHeader>

                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

                                    <div className="flex items-center gap-2">
                                        <Calendar className={`w-4 h-4 ${currentIconColor}`} />
                                        <p className="text-gray-600">
                                            <span className="font-medium text-gray-700">Start Date: </span>
                                            {formatDateForInput(request.startdate)}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Calendar className={`w-4 h-4 ${currentIconColor}`} />
                                        <p className="text-gray-600">
                                            <span className="font-medium text-gray-700">End Date: </span>
                                            {formatDateForInput(request.enddate)}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <User className={`w-4 h-4 ${currentIconColor}`} />
                                        <p className="text-gray-600">
                                            <span className="font-medium text-gray-700">Manager: </span>
                                            {request.reportingManager?.firstname} {request.reportingManager?.lastname}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Building2 className={`w-4 h-4 ${currentIconColor}`} />
                                        <p className="text-gray-600">
                                            <span className="font-medium text-gray-700">HR: </span>
                                            {request.assignedHR?.firstname} {request.assignedHR?.lastname}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <User className={`w-4 h-4 ${currentIconColor}`} />
                                        <p className="text-gray-600">
                                            <span className="font-medium text-gray-700">Requested By: </span>
                                            {request.employee?.firstname} {request.employee?.lastname}
                                        </p>
                                    </div>

                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <Card className="col-span-full p-6 text-center text-gray-500">
                        No leave request found.
                    </Card>
                )}

                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogContent hideCloseButton className="max-w-[95vw] sm:max-w-[800px] p-0 max-h-[90vh] overflow-y-auto bg-white border border-slate-200 shadow-xl [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full">
                        {selectedLeave && (
                            <>
                                <DialogHeader className="px-3 pt-3 pb-3 border-b bg-slate-50/50">
                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between items-start gap-4">
                                            <div className="space-y-1">
                                                <DialogTitle className="text-xl font-bold text-slate-800 leading-tight">
                                                    {selectedLeave.subjectTitle}
                                                </DialogTitle>
                                                <DialogDescription className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded w-fit">
                                                    ID: {selectedLeave._id}
                                                </DialogDescription>
                                            </div>
                                            <Badge className={`${getStatusBadgeColor(selectedLeave.status)} px-3 py-1 text-xs uppercase tracking-wider shadow-sm`}>
                                                {selectedLeave.status}
                                            </Badge>
                                        </div>
                                        <div>
                                            <Badge variant="outline" className="text-slate-600 bg-white border-slate-200 pl-1 pr-3 py-1 gap-1.5 shadow-sm">
                                                <div className={`w-1.5 h-1.5 rounded-full ${activeSubTab === 'pending' ? 'bg-yellow-500' : 'bg-blue-500'}`} />
                                                {selectedLeave?.leaveType?.leaveTypeName}
                                            </Badge>
                                        </div>
                                    </div>
                                </DialogHeader>

                                <div className="pt-0 p-3 space-y-8">
                                    {/* Timeline Section */}
                                    <div className="space-y-3">
                                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Timeline</h4>
                                        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 !mt-1">
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                                    <Calendar className="w-3.5 h-3.5" /> Start Date :
                                                </div>
                                                <p className="font-semibold text-slate-700 text-sm">
                                                    {formatDateForInput(selectedLeave.startdate)}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2 pl-4 border-l border-slate-200">
                                                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                                    <Calendar className="w-3.5 h-3.5" /> End Date :
                                                </div>
                                                <p className="font-semibold text-slate-700 text-sm">
                                                    {formatDateForInput(selectedLeave.enddate)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* People Section */}
                                    <div className="space-y-2 !mt-[15px]">
                                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">People Involved</h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                                            <div className="bg-white p-1.5 rounded-lg border border-slate-100 shadow-sm flex items-center gap-3">
                                                <div className="p-2 bg-blue-50 text-blue-600 rounded-full">
                                                    <User className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 font-medium">Request By</p>
                                                    <p className="text-sm font-semibold text-slate-700">{selectedLeave.employee?.firstname} {selectedLeave.employee?.lastname}</p>
                                                </div>
                                            </div>

                                            <div className="bg-white p-1.5 rounded-lg border border-slate-100 shadow-sm flex items-center gap-3">
                                                <div className="p-2 bg-purple-50 text-purple-600 rounded-full">
                                                    <User className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 font-medium">Manager</p>
                                                    <p className="text-sm font-semibold text-slate-700">{selectedLeave.reportingManager?.firstname} {selectedLeave.reportingManager?.lastname}</p>
                                                </div>
                                            </div>

                                            <div className="bg-white p-1.5 rounded-lg border border-slate-100 shadow-sm flex items-center gap-3">
                                                <div className="p-2 bg-pink-50 text-pink-600 rounded-full">
                                                    <Building2 className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 font-medium">HR</p>
                                                    <p className="text-sm font-semibold text-slate-700">{selectedLeave.assignedHR?.firstname} {selectedLeave.assignedHR?.lastname}</p>
                                                </div>
                                            </div>

                                            <div className="bg-white p-1.5 rounded-lg border border-slate-100 shadow-sm flex items-center gap-3">
                                                <div className="p-2 bg-orange-50 text-orange-600 rounded-full">
                                                    <User className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 font-medium">Backup User</p>
                                                    <p className="text-sm font-semibold text-slate-700">{selectedLeave.backupUser?.firstname} {selectedLeave.backupUser?.lastname}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Additional Info Section */}
                                    <div className="space-y-2 !mt-[15px]">
                                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Details</h4>
                                        <div className="space-y-4">
                                            <div className="space-y-1.5">
                                                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                                    <Book className="w-4 h-4 text-slate-900" /> Description
                                                </div>
                                                <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                                                    {selectedLeave.details || "No matching details provided."}
                                                </p>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-1.5 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                                        <User className="w-4 h-4 text-slate-900" /> Consented With
                                                    </div>
                                                    <p className="text-sm text-slate-600 font-medium pl-6">
                                                        {selectedLeave.consentWith || "N/A"}
                                                    </p>
                                                </div>

                                                <div className="space-y-1.5 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                                        <Image className="w-4 h-4 text-slate-900" /> Attachment
                                                    </div>
                                                    <div className="pl-6">
                                                        {selectedLeave?.attachment ? (
                                                            <button
                                                                onClick={handleDownload}
                                                                className="inline-flex items-center gap-2 text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline bg-blue-100/50 px-2 py-1 rounded-md transition-colors"
                                                            >
                                                                <Download className="w-3.5 h-3.5" />
                                                                Download File
                                                            </button>
                                                        ) : (
                                                            <span className="text-xs text-slate-400 italic">No attachment</span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Approval Timeline */}
                                    <div className="space-y-3 !mt-[15px]">
                                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">
                                            Approval Timeline
                                        </h4>

                                        <div className="space-y-3">
                                            {selectedLeave.history?.map((item, index) => (
                                                <div key={index} className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                                    <div className="flex justify-between items-center">
                                                        <div className="flex items-center gap-2">
                                                            <Badge variant="outline" className="text-xs uppercase">
                                                                {item.role}
                                                            </Badge>
                                                            <span className="text-sm font-semibold text-slate-700">
                                                                {item.status}
                                                            </span>
                                                        </div>

                                                        <span className="text-xs text-slate-500">
                                                            {new Date(item.at).toLocaleDateString()}
                                                        </span>
                                                    </div>

                                                    {item.remark && (
                                                        <p className="text-xs text-slate-600 mt-1 italic">
                                                            {item.remark}
                                                        </p>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-2 border-t bg-slate-50 flex justify-end gap-3 rounded-b-lg">
                                    <Button
                                        variant="outline"
                                        onClick={() => setOpen(false)}
                                        className="border-slate-300 text-slate-700 hover:bg-slate-100"
                                    >
                                        Close
                                    </Button>

                                    {selectedLeave.status === "declined" &&
                                        selectedLeave.reRequestCount === 0 && (

                                            <Button
                                                onClick={() => {
                                                    setOpen(false);          // 🔥 Close current dialog
                                                    setIsReRequestOpen(true); // 🔥 Open re-request dialog
                                                }}
                                                className="bg-blue-600 hover:bg-blue-700 text-white"
                                            >
                                                Re-Request
                                            </Button>
                                        )}
                                </div>

                            </>
                        )}
                    </DialogContent>
                </Dialog>
                <ReRequestLeaveDialog
                    open={isReRequestOpen}
                    setOpen={setIsReRequestOpen}
                    leave={selectedLeave}
                    onSuccess={() => {
                        setIsReRequestOpen(false);

                        dispatch(HandleGetMyLeaves({
                            apiroute: "GETMYLEAVE",
                            employeeId
                        }));
                    }}
                />
            </div>
        </div >
    )
}
