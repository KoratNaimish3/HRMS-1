import { useState } from "react"
import { Upload, FileSpreadsheet, Edit, RefreshCw, Lock, Unlock, Calendar, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export const AttendanceAdminView = () => {
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")
    const [manualEntryData, setManualEntryData] = useState({
        employee: "",
        date: "",
        checkIn: "",
        checkOut: "",
        reason: ""
    })

    const handleManualEntryChange = (field, value) => {
        setManualEntryData(prev => ({ ...prev, [field]: value }))
    }

    const recentActivity = [
        { id: 1, action: "Bulk Import", details: "150 punch records imported", user: "Admin", timestamp: "2026-01-07 10:30 AM" },
        { id: 2, action: "Manual Entry", details: "Added attendance for John Doe", user: "HR Manager", timestamp: "2026-01-07 09:15 AM" },
        { id: 3, action: "Status Recalculation", details: "December 2025 attendance recalculated", user: "System", timestamp: "2026-01-06 11:00 PM" },
        { id: 4, action: "Lock Applied", details: "December 2025 attendance locked", user: "Admin", timestamp: "2026-01-06 10:45 PM" },
    ]

    return (
        <div className="attendance-admin-view space-y-6">
            {/* Admin Actions Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Bulk Import */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow-lg border-2 border-blue-300">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-blue-600 rounded-lg">
                            <Upload className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-blue-800">Bulk Import Punches</h3>
                    </div>
                    <p className="text-sm text-gray-700 mb-4">Upload CSV or Excel file with punch records</p>
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Input type="file" accept=".csv,.xlsx" className="flex-1 border-blue-300" />
                        </div>
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                            <FileSpreadsheet className="w-4 h-4 mr-2" />
                            Upload & Import
                        </Button>
                        <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                            Download Template
                        </Button>
                    </div>
                    <div className="mt-4 p-3 bg-blue-100 rounded border border-blue-300">
                        <p className="text-xs text-blue-800">
                            <strong>Format:</strong> Employee ID, Date, Check-In Time, Check-Out Time
                        </p>
                    </div>
                </div>

                {/* Manual Attendance Entry */}
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg shadow-lg border-2 border-green-300">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-green-600 rounded-lg">
                            <Edit className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-green-800">Manual Attendance Entry</h3>
                    </div>
                    <p className="text-sm text-gray-700 mb-4">Add or correct individual attendance record</p>
                    <div className="space-y-3">
                        <Input
                            placeholder="Employee ID or Name"
                            value={manualEntryData.employee}
                            onChange={(e) => handleManualEntryChange('employee', e.target.value)}
                            className="border-green-300"
                        />
                        <Input
                            type="date"
                            value={manualEntryData.date}
                            onChange={(e) => handleManualEntryChange('date', e.target.value)}
                            className="border-green-300"
                        />
                        <div className="grid grid-cols-2 gap-2">
                            <Input
                                type="time"
                                placeholder="Check-In"
                                value={manualEntryData.checkIn}
                                onChange={(e) => handleManualEntryChange('checkIn', e.target.value)}
                                className="border-green-300"
                            />
                            <Input
                                type="time"
                                placeholder="Check-Out"
                                value={manualEntryData.checkOut}
                                onChange={(e) => handleManualEntryChange('checkOut', e.target.value)}
                                className="border-green-300"
                            />
                        </div>
                        <Input
                            placeholder="Reason for manual entry"
                            value={manualEntryData.reason}
                            onChange={(e) => handleManualEntryChange('reason', e.target.value)}
                            className="border-green-300"
                        />
                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                            <Edit className="w-4 h-4 mr-2" />
                            Add Manual Entry
                        </Button>
                    </div>
                </div>

                {/* Attendance Status Recalculation */}
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg shadow-lg border-2 border-purple-300">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-purple-600 rounded-lg">
                            <RefreshCw className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-purple-800">Recalculate Status</h3>
                    </div>
                    <p className="text-sm text-gray-700 mb-4">Recalculate derived metrics for date range</p>
                    <div className="space-y-3">
                        <div>
                            <label className="text-sm font-semibold text-gray-700 block mb-1">Start Date</label>
                            <Input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="border-purple-300"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-semibold text-gray-700 block mb-1">End Date</label>
                            <Input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="border-purple-300"
                            />
                        </div>
                        <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Recalculate Metrics
                        </Button>
                    </div>
                    <div className="mt-4 p-3 bg-purple-100 rounded border border-purple-300">
                        <p className="text-xs text-purple-800">
                            <strong>Note:</strong> This will recalculate total hours, overtime, and attendance status
                        </p>
                    </div>
                </div>

                {/* Lock/Unlock Attendance */}
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg shadow-lg border-2 border-orange-300">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-orange-600 rounded-lg">
                            <Lock className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-orange-800">Lock/Unlock Period</h3>
                    </div>
                    <p className="text-sm text-gray-700 mb-4">Control editing permissions for attendance records</p>
                    <div className="space-y-3">
                        <div>
                            <label className="text-sm font-semibold text-gray-700 block mb-1">Select Month/Year</label>
                            <Input
                                type="month"
                                className="border-orange-300"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <Button className="bg-red-600 hover:bg-red-700 text-white">
                                <Lock className="w-4 h-4 mr-2" />
                                Lock Period
                            </Button>
                            <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white">
                                <Unlock className="w-4 h-4 mr-2" />
                                Unlock Period
                            </Button>
                        </div>
                    </div>
                    <div className="mt-4 p-3 bg-orange-100 rounded border border-orange-300 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-orange-800 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-orange-800">
                            <strong>Warning:</strong> Locked periods cannot be edited except through amendment workflow
                        </p>
                    </div>
                </div>
            </div>

            {/* Recent Admin Activity */}
            <div className="bg-white rounded-lg shadow-lg border-2 border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-gray-700 to-gray-900 p-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Calendar className="w-5 h-5" />
                        Recent Admin Activity
                    </h3>
                </div>
                <div className="p-4">
                    <div className="space-y-3">
                        {recentActivity.map(activity => (
                            <div key={activity.id} className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500 hover:bg-gray-100 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-bold text-gray-800">{activity.action}</span>
                                            <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs font-semibold">
                                                {activity.user}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600">{activity.details}</p>
                                    </div>
                                    <span className="text-xs text-gray-500 whitespace-nowrap ml-4">{activity.timestamp}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Locked Periods Status */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg shadow-lg border-2 border-red-300">
                <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                    <Lock className="w-5 h-5" />
                    Currently Locked Periods
                </h3>
                <div className="grid md:grid-cols-3 gap-3">
                    <div className="bg-white p-4 rounded-lg border-2 border-red-300">
                        <p className="font-semibold text-gray-800">December 2025</p>
                        <p className="text-sm text-gray-600 mt-1">Locked on: 2026-01-06</p>
                        <p className="text-xs text-red-600 mt-2">Payroll processed</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border-2 border-red-300">
                        <p className="font-semibold text-gray-800">November 2025</p>
                        <p className="text-sm text-gray-600 mt-1">Locked on: 2025-12-05</p>
                        <p className="text-xs text-red-600 mt-2">Payroll processed</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border-2 border-red-300">
                        <p className="font-semibold text-gray-800">October 2025</p>
                        <p className="text-sm text-gray-600 mt-1">Locked on: 2025-11-05</p>
                        <p className="text-xs text-red-600 mt-2">Payroll processed</p>
                    </div>
                </div>
            </div>

            {/* Statistics Summary */}
            <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-lg shadow-md border-2 border-blue-300">
                    <p className="text-sm font-semibold text-gray-700">Total Records (Today)</p>
                    <p className="text-3xl font-bold text-blue-800 mt-2">248</p>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-md border-2 border-green-300">
                    <p className="text-sm font-semibold text-gray-700">Manual Entries (Month)</p>
                    <p className="text-3xl font-bold text-green-800 mt-2">45</p>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-md border-2 border-purple-300">
                    <p className="text-sm font-semibold text-gray-700">Corrections Approved</p>
                    <p className="text-3xl font-bold text-purple-800 mt-2">32</p>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-md border-2 border-orange-300">
                    <p className="text-sm font-semibold text-gray-700">Pending Amendments</p>
                    <p className="text-3xl font-bold text-orange-800 mt-2">7</p>
                </div>
            </div>
        </div>
    )
}
