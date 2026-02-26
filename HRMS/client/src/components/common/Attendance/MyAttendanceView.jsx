import { useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, Clock, AlertCircle, CheckCircle2, XCircle, FileEdit, Plus, Pencil, Trash2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog"

export const MyAttendanceView = () => {
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [showDayDetails, setShowDayDetails] = useState(false)
    const [showCreateDialog, setShowCreateDialog] = useState(false)
    const [showEditDialog, setShowEditDialog] = useState(false)
    const [editingRequest, setEditingRequest] = useState(null)

    // Correction Request Form State
    const [correctionForm, setCorrectionForm] = useState({
        date: "",
        type: "missing-punch",
        checkIn: "",
        checkOut: "",
        reason: "",
        description: ""
    })

    // Sample correction requests data - replace with actual API data
    const [correctionRequests, setCorrectionRequests] = useState([
        {
            id: 1,
            date: "2026-01-03",
            type: "Missing Punch",
            checkIn: "09:00",
            checkOut: "18:00",
            reason: "Forgot to check out",
            status: "pending",
            submittedOn: "2026-01-04",
            canEdit: true
        },
        {
            id: 2,
            date: "2026-01-02",
            type: "Incorrect Time",
            checkIn: "09:00",
            checkOut: "18:00",
            reason: "Biometric system error",
            status: "approved",
            submittedOn: "2026-01-03",
            canEdit: false
        },
        {
            id: 3,
            date: "2025-12-30",
            type: "Missing Punch",
            checkIn: "08:55",
            checkOut: "",
            reason: "Emergency leave - forgot to punch out",
            status: "rejected",
            submittedOn: "2026-01-02",
            canEdit: false
        }
    ])

    // Sample data - replace with actual API data
    const attendanceData = {
        "2026-01-01": { status: "present", checkIn: "09:00", checkOut: "18:00" },
        "2026-01-02": { status: "present", checkIn: "09:15", checkOut: "18:05" },
        "2026-01-03": { status: "absent", checkIn: null, checkOut: null },
        "2026-01-04": { status: "weekend" },
        "2026-01-05": { status: "weekend" },
        "2026-01-06": { status: "present", checkIn: "08:55", checkOut: "18:00" },
        "2026-01-07": { status: "present", checkIn: "09:00", checkOut: "17:30" }
    }

    const handleFormChange = (field, value) => {
        setCorrectionForm(prev => ({ ...prev, [field]: value }))
    }

    const handleCreateRequest = () => {
        const newRequest = {
            id: correctionRequests.length + 1,
            date: correctionForm.date,
            type: correctionForm.type === "missing-punch" ? "Missing Punch" : "Incorrect Time",
            checkIn: correctionForm.checkIn,
            checkOut: correctionForm.checkOut,
            reason: correctionForm.reason,
            status: "draft",
            submittedOn: new Date().toISOString().split('T')[0],
            canEdit: true
        }
        setCorrectionRequests(prev => [newRequest, ...prev])
        setCorrectionForm({
            date: "",
            type: "missing-punch",
            checkIn: "",
            checkOut: "",
            reason: "",
            description: ""
        })
        setShowCreateDialog(false)
    }

    const handleEditRequest = (request) => {
        setEditingRequest(request)
        setCorrectionForm({
            date: request.date,
            type: request.type === "Missing Punch" ? "missing-punch" : "incorrect-time",
            checkIn: request.checkIn,
            checkOut: request.checkOut,
            reason: request.reason,
            description: ""
        })
        setShowEditDialog(true)
    }

    const handleUpdateRequest = () => {
        setCorrectionRequests(prev => prev.map(req =>
            req.id === editingRequest.id
                ? {
                    ...req,
                    date: correctionForm.date,
                    type: correctionForm.type === "missing-punch" ? "Missing Punch" : "Incorrect Time",
                    checkIn: correctionForm.checkIn,
                    checkOut: correctionForm.checkOut,
                    reason: correctionForm.reason
                }
                : req
        ))
        setCorrectionForm({
            date: "",
            type: "missing-punch",
            checkIn: "",
            checkOut: "",
            reason: "",
            description: ""
        })
        setShowEditDialog(false)
        setEditingRequest(null)
    }

    const handleCancelRequest = (requestId) => {
        if (window.confirm("Are you sure you want to cancel this correction request?")) {
            setCorrectionRequests(prev => prev.filter(req => req.id !== requestId))
        }
    }

    const handleSubmitRequest = (requestId) => {
        setCorrectionRequests(prev => prev.map(req =>
            req.id === requestId
                ? { ...req, status: "pending", canEdit: false }
                : req
        ))
    }

    const getStatusColor = (status) => {
        switch (status) {
            case "present": return "bg-green-100 border-green-500 text-green-800"
            case "absent": return "bg-red-100 border-red-500 text-red-800"
            case "weekend": return "bg-gray-100 border-gray-400 text-gray-600"
            case "half-day": return "bg-yellow-100 border-yellow-500 text-yellow-800"
            case "leave": return "bg-blue-100 border-blue-500 text-blue-800"
            default: return "bg-white border-gray-300"
        }
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case "present": return <CheckCircle2 className="w-4 h-4" />
            case "absent": return <XCircle className="w-4 h-4" />
            case "half-day": return <AlertCircle className="w-4 h-4" />
            default: return null
        }
    }

    const getRequestStatusBadge = (status) => {
        const badges = {
            "draft": <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">Draft</span>,
            "pending": <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">Pending</span>,
            "approved": <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Approved</span>,
            "rejected": <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">Rejected</span>,
        }
        return badges[status] || badges["draft"]
    }

    const getDaysInMonth = (date) => {
        const year = date.getFullYear()
        const month = date.getMonth()
        const firstDay = new Date(year, month, 1)
        const lastDay = new Date(year, month + 1, 0)
        const daysInMonth = lastDay.getDate()
        const startingDayOfWeek = firstDay.getDay()

        return { daysInMonth, startingDayOfWeek }
    }

    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(selectedDate)

    const previousMonth = () => {
        setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))
    }

    const nextMonth = () => {
        setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1))
    }

    const formatDateKey = (day) => {
        const year = selectedDate.getFullYear()
        const month = String(selectedDate.getMonth() + 1).padStart(2, '0')
        const dayStr = String(day).padStart(2, '0')
        return `${year}-${month}-${dayStr}`
    }

    return (
        <div className="my-attendance-view space-y-6">
            {/* Summary Cards */}
            <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-lg border-2 border-green-300 shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-green-700">Present Days</p>
                            <p className="text-3xl font-bold text-green-800 mt-2">22</p>
                        </div>
                        <CheckCircle2 className="w-10 h-10 text-green-600 opacity-50" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-lg border-2 border-red-300 shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-red-700">Absent Days</p>
                            <p className="text-3xl font-bold text-red-800 mt-2">2</p>
                        </div>
                        <XCircle className="w-10 h-10 text-red-600 opacity-50" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-5 rounded-lg border-2 border-yellow-300 shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-yellow-700">Late Arrivals</p>
                            <p className="text-3xl font-bold text-yellow-800 mt-2">3</p>
                        </div>
                        <Clock className="w-10 h-10 text-yellow-600 opacity-50" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-lg border-2 border-blue-300 shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold text-blue-700">Early Departures</p>
                            <p className="text-3xl font-bold text-blue-800 mt-2">1</p>
                        </div>
                        <AlertCircle className="w-10 h-10 text-blue-600 opacity-50" />
                    </div>
                </div>
            </div>

            {/* Calendar and Correction Requests Side by Side */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Calendar Section */}
                <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-blue-200">
                    {/* Calendar Header */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-blue-600" />
                            {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </h2>
                        <div className="flex gap-2">
                            <Button onClick={previousMonth} variant="outline" size="sm" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                                <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <Button onClick={nextMonth} variant="outline" size="sm" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                                <ChevronRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-2">
                        {/* Day Headers */}
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="text-center font-bold text-gray-700 py-2 text-sm">
                                {day}
                            </div>
                        ))}

                        {/* Empty cells for days before month starts */}
                        {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                            <div key={`empty-${index}`} className="aspect-square"></div>
                        ))}

                        {/* Calendar Days */}
                        {Array.from({ length: daysInMonth }).map((_, index) => {
                            const day = index + 1
                            const dateKey = formatDateKey(day)
                            const dayData = attendanceData[dateKey] || {}
                            const status = dayData.status || "unmarked"

                            return (
                                <button
                                    key={day}
                                    onClick={() => {
                                        setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day))
                                        setShowDayDetails(true)
                                    }}
                                    className={`aspect-square p-2 rounded-lg border-2 ${getStatusColor(status)} hover:shadow-lg transition-all flex flex-col items-center justify-center cursor-pointer`}
                                >
                                    <span className="font-semibold text-sm">{day}</span>
                                    {getStatusIcon(status)}
                                </button>
                            )
                        })}
                    </div>

                    {/* Legend */}
                    <div className="mt-6 flex flex-wrap gap-3 justify-center border-t-2 border-gray-200 pt-4">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded bg-green-500"></div>
                            <span className="text-xs text-gray-700">Present</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded bg-red-500"></div>
                            <span className="text-xs text-gray-700">Absent</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded bg-yellow-500"></div>
                            <span className="text-xs text-gray-700">Half Day</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded bg-blue-500"></div>
                            <span className="text-xs text-gray-700">Leave</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded bg-gray-400"></div>
                            <span className="text-xs text-gray-700">Weekend</span>
                        </div>
                    </div>
                </div>

                {/* Correction Requests Section */}
                <div className="bg-white rounded-lg shadow-lg border-2 border-purple-200 overflow-hidden flex flex-col">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <FileEdit className="w-5 h-5" />
                        My Correction Requests
                    </h3>
                    <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                        <DialogTrigger asChild>
                            <Button className="bg-white text-purple-600 hover:bg-purple-50">
                                <Plus className="w-4 h-4 mr-2" />
                                Create Request
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                            <DialogHeader>
                                <DialogTitle>Create Correction Request</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 mt-4">
                                <div>
                                    <label className="text-sm font-semibold text-gray-700 block mb-1">Date</label>
                                    <Input
                                        type="date"
                                        value={correctionForm.date}
                                        onChange={(e) => handleFormChange('date', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-gray-700 block mb-1">Request Type</label>
                                    <select
                                        value={correctionForm.type}
                                        onChange={(e) => handleFormChange('type', e.target.value)}
                                        className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                                    >
                                        <option value="missing-punch">Missing Punch</option>
                                        <option value="incorrect-time">Incorrect Time</option>
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-sm font-semibold text-gray-700 block mb-1">Check In</label>
                                        <Input
                                            type="time"
                                            value={correctionForm.checkIn}
                                            onChange={(e) => handleFormChange('checkIn', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-gray-700 block mb-1">Check Out</label>
                                        <Input
                                            type="time"
                                            value={correctionForm.checkOut}
                                            onChange={(e) => handleFormChange('checkOut', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-gray-700 block mb-1">Reason</label>
                                    <textarea
                                        value={correctionForm.reason}
                                        onChange={(e) => handleFormChange('reason', e.target.value)}
                                        placeholder="Explain why this correction is needed..."
                                        className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                                        rows="3"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <Button onClick={handleCreateRequest} className="flex-1 bg-purple-600 hover:bg-purple-700">
                                        Save as Draft
                                    </Button>
                                    <DialogClose asChild>
                                        <Button variant="outline" className="flex-1">
                                            Cancel
                                        </Button>
                                    </DialogClose>
                                </div>
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="p-4 flex-1 overflow-y-auto">
                    {correctionRequests.length === 0 ? (
                        <div className="text-center py-12">
                            <FileEdit className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500">No correction requests yet</p>
                            <p className="text-sm text-gray-400 mt-1">Create a request to correct attendance records</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {correctionRequests.map(request => (
                                <div key={request.id} className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <p className="font-bold text-gray-800">{request.type}</p>
                                                {getRequestStatusBadge(request.status)}
                                            </div>
                                            <p className="text-sm text-gray-600">Date: {request.date}</p>
                                            <p className="text-sm text-gray-600">Check In: {request.checkIn || 'N/A'} | Check Out: {request.checkOut || 'N/A'}</p>
                                            <p className="text-xs text-gray-500 mt-2">Reason: {request.reason}</p>
                                            <p className="text-xs text-gray-400 mt-1">Submitted: {request.submittedOn}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        {request.canEdit && (
                                            <>
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleEditRequest(request)}
                                                    className="bg-blue-600 hover:bg-blue-700 text-white"
                                                >
                                                    <Pencil className="w-3 h-3 mr-1" /> Edit
                                                </Button>
                                                {request.status === "draft" && (
                                                    <Button
                                                        size="sm"
                                                        onClick={() => handleSubmitRequest(request.id)}
                                                        className="bg-green-600 hover:bg-green-700 text-white"
                                                    >
                                                        <Send className="w-3 h-3 mr-1" /> Submit
                                                    </Button>
                                                )}
                                            </>
                                        )}
                                        {(request.status === "draft" || request.status === "pending") && (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleCancelRequest(request.id)}
                                                className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                                            >
                                                <Trash2 className="w-3 h-3 mr-1" /> Cancel
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                </div>
            </div>

            {/* Edit Correction Request Dialog */}
            <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Edit Correction Request</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                        <div>
                            <label className="text-sm font-semibold text-gray-700 block mb-1">Date</label>
                            <Input
                                type="date"
                                value={correctionForm.date}
                                onChange={(e) => handleFormChange('date', e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="text-sm font-semibold text-gray-700 block mb-1">Request Type</label>
                            <select
                                value={correctionForm.type}
                                onChange={(e) => handleFormChange('type', e.target.value)}
                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors bg-white"
                            >
                                <option value="missing-punch">Missing Punch</option>
                                <option value="incorrect-time">Incorrect Time</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-sm font-semibold text-gray-700 block mb-1">Check In</label>
                                <Input
                                    type="time"
                                    value={correctionForm.checkIn}
                                    onChange={(e) => handleFormChange('checkIn', e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-gray-700 block mb-1">Check Out</label>
                                <Input
                                    type="time"
                                    value={correctionForm.checkOut}
                                    onChange={(e) => handleFormChange('checkOut', e.target.value)}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-semibold text-gray-700 block mb-1">Reason</label>
                            <textarea
                                value={correctionForm.reason}
                                onChange={(e) => handleFormChange('reason', e.target.value)}
                                placeholder="Explain why this correction is needed..."
                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2.5 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                                rows="3"
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={handleUpdateRequest} className="flex-1 bg-blue-600 hover:bg-blue-700">
                                Update Request
                            </Button>
                            <DialogClose asChild>
                                <Button variant="outline" className="flex-1">
                                    Cancel
                                </Button>
                            </DialogClose>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Day Details Modal */}
            {showDayDetails && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowDayDetails(false)}>
                    <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-xl font-bold text-gray-800 mb-4">
                            {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </h3>
                        <div className="space-y-3">
                            <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                                <p className="text-sm font-semibold text-gray-700">Check In</p>
                                <p className="text-lg font-bold text-blue-800">09:00 AM</p>
                            </div>
                            <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                                <p className="text-sm font-semibold text-gray-700">Check Out</p>
                                <p className="text-lg font-bold text-green-800">06:00 PM</p>
                            </div>
                            <div className="bg-purple-50 p-3 rounded border-l-4 border-purple-500">
                                <p className="text-sm font-semibold text-gray-700">Total Hours</p>
                                <p className="text-lg font-bold text-purple-800">9 hours</p>
                            </div>
                        </div>
                        <Button onClick={() => setShowDayDetails(false)} className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                            Close
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}
