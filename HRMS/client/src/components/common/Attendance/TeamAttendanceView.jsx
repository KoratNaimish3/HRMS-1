import { useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, Filter, CheckCircle, XCircle, AlertTriangle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const TeamAttendanceView = () => {
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [departmentFilter, setDepartmentFilter] = useState("all")
    const [roleFilter, setRoleFilter] = useState("all")
    const [locationFilter, setLocationFilter] = useState("all")

    // Sample data - replace with actual API data
    const teamMembers = [
        { id: 1, name: "John Doe", department: "Engineering", role: "Developer", location: "Office A", status: "present", checkIn: "09:00", checkOut: "18:00", hours: "9h" },
        { id: 2, name: "Jane Smith", department: "Engineering", role: "Designer", location: "Office A", status: "present", checkIn: "09:15", checkOut: "18:05", hours: "8h 50m" },
        { id: 3, name: "Mike Johnson", department: "Marketing", role: "Manager", location: "Office B", status: "absent", checkIn: null, checkOut: null, hours: "0h" },
        { id: 4, name: "Sarah Williams", department: "Engineering", role: "Developer", location: "Remote", status: "present", checkIn: "08:55", checkOut: "17:55", hours: "9h" },
        { id: 5, name: "Tom Brown", department: "Sales", role: "Executive", location: "Office A", status: "half-day", checkIn: "09:00", checkOut: "13:00", hours: "4h" },
        { id: 6, name: "Emily Davis", department: "HR", role: "Manager", location: "Office B", status: "on-leave", checkIn: null, checkOut: null, hours: "0h" },
    ]

    const exceptions = [
        { id: 1, employee: "Mike Johnson", issue: "Absent without notice", severity: "high" },
        { id: 2, employee: "Tom Brown", issue: "Early departure pending approval", severity: "medium" },
        { id: 3, employee: "Jane Smith", issue: "Late arrival (15 min)", severity: "low" },
    ]

    const correctionRequests = [
        { id: 1, employee: "John Doe", date: "2026-01-05", type: "Missing Punch", reason: "Forgot to check out", status: "pending" },
        { id: 2, employee: "Sarah Williams", date: "2026-01-04", type: "Manual Entry", reason: "Biometric issue", status: "pending" },
    ]

    const getStatusBadge = (status) => {
        const badges = {
            "present": <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Present</span>,
            "absent": <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold flex items-center gap-1"><XCircle className="w-3 h-3" /> Absent</span>,
            "half-day": <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold flex items-center gap-1"><Clock className="w-3 h-3" /> Half Day</span>,
            "on-leave": <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">On Leave</span>,
        }
        return badges[status] || <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">Unknown</span>
    }

    const getSeverityColor = (severity) => {
        const colors = {
            "high": "bg-red-100 border-red-500 text-red-800",
            "medium": "bg-yellow-100 border-yellow-500 text-yellow-800",
            "low": "bg-blue-100 border-blue-500 text-blue-800",
        }
        return colors[severity] || "bg-gray-100 border-gray-500 text-gray-800"
    }

    const previousDay = () => {
        const newDate = new Date(selectedDate)
        newDate.setDate(newDate.getDate() - 1)
        setSelectedDate(newDate)
    }

    const nextDay = () => {
        const newDate = new Date(selectedDate)
        newDate.setDate(newDate.getDate() + 1)
        setSelectedDate(newDate)
    }

    const goToToday = () => {
        setSelectedDate(new Date())
    }

    return (
        <div className="team-attendance-view space-y-6">
            {/* Summary Cards */}
            <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-lg border-2 border-green-300 shadow-md">
                    <p className="text-sm font-semibold text-green-700">Present</p>
                    <p className="text-3xl font-bold text-green-800 mt-2">3</p>
                    <p className="text-xs text-green-600 mt-1">50% of team</p>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-lg border-2 border-red-300 shadow-md">
                    <p className="text-sm font-semibold text-red-700">Absent</p>
                    <p className="text-3xl font-bold text-red-800 mt-2">1</p>
                    <p className="text-xs text-red-600 mt-1">16% of team</p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-lg border-2 border-blue-300 shadow-md">
                    <p className="text-sm font-semibold text-blue-700">On Leave</p>
                    <p className="text-3xl font-bold text-blue-800 mt-2">1</p>
                    <p className="text-xs text-blue-600 mt-1">16% of team</p>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-5 rounded-lg border-2 border-yellow-300 shadow-md">
                    <p className="text-sm font-semibold text-yellow-700">Half Day</p>
                    <p className="text-3xl font-bold text-yellow-800 mt-2">1</p>
                    <p className="text-xs text-yellow-600 mt-1">16% of team</p>
                </div>
            </div>

            {/* Date Selector and Filters */}
            <div className="bg-white p-4 rounded-lg shadow-lg border-2 border-blue-200">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    {/* Date Navigation */}
                    <div className="flex items-center gap-3">
                        <Button onClick={previousDay} variant="outline" size="sm" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <div className="text-center">
                            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-blue-600" />
                                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </h2>
                        </div>
                        <Button onClick={nextDay} variant="outline" size="sm" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                        <Button onClick={goToToday} variant="outline" size="sm" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white">
                            Today
                        </Button>
                    </div>

                    {/* Filters */}
                    <div className="flex gap-2 flex-wrap">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                                    <Filter className="w-4 h-4 mr-2" />
                                    Department: {departmentFilter === "all" ? "All" : departmentFilter}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuLabel>Filter by Department</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => setDepartmentFilter("all")}>All Departments</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setDepartmentFilter("Engineering")}>Engineering</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setDepartmentFilter("Marketing")}>Marketing</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setDepartmentFilter("Sales")}>Sales</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setDepartmentFilter("HR")}>HR</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                                    <Filter className="w-4 h-4 mr-2" />
                                    Location: {locationFilter === "all" ? "All" : locationFilter}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuLabel>Filter by Location</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => setLocationFilter("all")}>All Locations</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setLocationFilter("Office A")}>Office A</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setLocationFilter("Office B")}>Office B</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setLocationFilter("Remote")}>Remote</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Team Attendance Grid */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow-lg border-2 border-blue-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-4">
                            <h3 className="text-xl font-bold text-white">Team Attendance</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Employee</th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Department</th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Check In</th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Check Out</th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Hours</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {teamMembers.map((member, index) => (
                                        <tr key={member.id} className={`border-t ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}>
                                            <td className="px-4 py-3 font-medium text-gray-800">{member.name}</td>
                                            <td className="px-4 py-3 text-sm text-gray-600">{member.department}</td>
                                            <td className="px-4 py-3 text-sm text-gray-600">{member.location}</td>
                                            <td className="px-4 py-3">{getStatusBadge(member.status)}</td>
                                            <td className="px-4 py-3 text-sm text-gray-600">{member.checkIn || '-'}</td>
                                            <td className="px-4 py-3 text-sm text-gray-600">{member.checkOut || '-'}</td>
                                            <td className="px-4 py-3 text-sm font-semibold text-gray-800">{member.hours}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Correction Requests */}
                    <div className="bg-white rounded-lg shadow-lg border-2 border-purple-200 overflow-hidden mt-6">
                        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4">
                            <h3 className="text-xl font-bold text-white">Pending Correction Requests</h3>
                        </div>
                        <div className="p-4 space-y-3">
                            {correctionRequests.map(request => (
                                <div key={request.id} className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="font-semibold text-gray-800">{request.employee}</p>
                                            <p className="text-sm text-gray-600">{request.date} - {request.type}</p>
                                            <p className="text-xs text-gray-500 mt-1">Reason: {request.reason}</p>
                                        </div>
                                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-semibold">
                                            {request.status.toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="flex gap-2 mt-3">
                                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white flex-1">
                                            <CheckCircle className="w-4 h-4 mr-1" /> Approve
                                        </Button>
                                        <Button size="sm" variant="outline" className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white flex-1">
                                            <XCircle className="w-4 h-4 mr-1" /> Reject
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Exceptions Panel */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow-lg border-2 border-orange-200 overflow-hidden sticky top-4">
                        <div className="bg-gradient-to-r from-orange-600 to-red-600 p-4">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5" />
                                Exceptions
                            </h3>
                        </div>
                        <div className="p-4 space-y-3">
                            {exceptions.map(exception => (
                                <div key={exception.id} className={`p-4 rounded-lg border-2 ${getSeverityColor(exception.severity)}`}>
                                    <p className="font-semibold">{exception.employee}</p>
                                    <p className="text-sm mt-1">{exception.issue}</p>
                                    <div className="flex justify-between items-center mt-2">
                                        <span className="text-xs font-semibold uppercase">{exception.severity} Priority</span>
                                        <Button size="sm" variant="outline" className="text-xs">
                                            Review
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 bg-gray-50 border-t">
                            <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                                Mark On-Duty
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
