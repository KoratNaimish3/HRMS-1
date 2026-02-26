import { useState, useMemo, useEffect } from "react"
import { useOutletContext } from "react-router-dom"
import { ReusableTable } from "../../../components/common/Dashboard/ReusableTable"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FolderKanban, Plus, Pencil, XCircle, CheckCircle, Clock, UserPlus, FileText, AlertCircle, Ban, RefreshCcw, ArrowLeft, Trash2 } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/CustomTabs"
import { gradientStyles } from "../../../utils/themeStyles"
import { HandleGetHREmployees } from "@/redux/Thunks/HREmployeesThunk"
import { useDispatch, useSelector } from "react-redux"
import { HandleGetProjectMaster, HandlePostProjectMaster } from "@/redux/Thunks/ProjectMasterThunk"
import { ProjectMasterTable } from "@/components/common/Dashboard/ProjectMasterTable"
import { clearFetchData } from "@/redux/Slices/ProjectResourceSlice"

export const ProjectsTimesheets = () => {
    const { themeColor = "blue" } = useOutletContext() || {}

    // Theme helpers
    const themeStyles = {
        red: {
            input: "border-red-600 focus:ring-red-600 focus:border-red-600",
            button: "bg-red-600 hover:bg-red-700 text-white",
            buttonOutline: "border-red-600 text-red-600 hover:bg-red-50",
            tabActive: "data-[state=active]:bg-red-100 data-[state=active]:text-red-700",
            badge: "bg-red-100 text-red-700",
            icon: "text-red-600",
            headerBg: "bg-red-500/10",
        },
        orange: {
            input: "border-orange-600 focus:ring-orange-600 focus:border-orange-600",
            button: "bg-orange-600 hover:bg-orange-700 text-white",
            buttonOutline: "border-orange-600 text-orange-600 hover:bg-orange-50",
            tabActive: "data-[state=active]:bg-orange-100 data-[state=active]:text-orange-700",
            badge: "bg-orange-100 text-orange-700",
            icon: "text-orange-600",
            headerBg: "bg-orange-500/10",
        },
        yellow: {
            input: "border-yellow-600 focus:ring-yellow-600 focus:border-yellow-600",
            button: "bg-yellow-600 hover:bg-yellow-700 text-white",
            buttonOutline: "border-yellow-600 text-yellow-600 hover:bg-yellow-50",
            tabActive: "data-[state=active]:bg-yellow-100 data-[state=active]:text-yellow-700",
            badge: "bg-yellow-100 text-yellow-700",
            icon: "text-yellow-600",
            headerBg: "bg-yellow-500/10",
        },
        green: {
            input: "border-green-600 focus:ring-green-600 focus:border-green-600",
            button: "bg-green-600 hover:bg-green-700 text-white",
            buttonOutline: "border-green-600 text-green-600 hover:bg-green-50",
            tabActive: "data-[state=active]:bg-green-100 data-[state=active]:text-green-700",
            badge: "bg-green-100 text-green-700",
            icon: "text-green-600",
            headerBg: "bg-green-500/10",
        },
        blue: {
            input: "border-blue-700 focus:ring-blue-700 focus:border-blue-700",
            button: "bg-blue-700 hover:bg-blue-800 text-white",
            buttonOutline: "border-blue-700 text-blue-700 hover:bg-blue-50",
            tabActive: "data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700",
            badge: "bg-blue-100 text-blue-700",
            icon: "text-blue-600",
            headerBg: "bg-blue-500/10",
        },
        indigo: {
            input: "border-indigo-600 focus:ring-indigo-600 focus:border-indigo-600",
            button: "bg-indigo-600 hover:bg-indigo-700 text-white",
            buttonOutline: "border-indigo-600 text-indigo-600 hover:bg-indigo-50",
            tabActive: "data-[state=active]:bg-indigo-100 data-[state=active]:text-indigo-700",
            badge: "bg-indigo-100 text-indigo-700",
            icon: "text-indigo-600",
            headerBg: "bg-indigo-500/10",
        },
        violet: {
            input: "border-violet-600 focus:ring-violet-600 focus:border-violet-600",
            button: "bg-violet-600 hover:bg-violet-700 text-white",
            buttonOutline: "border-violet-600 text-violet-600 hover:bg-violet-50",
            tabActive: "data-[state=active]:bg-violet-100 data-[state=active]:text-violet-700",
            badge: "bg-violet-100 text-violet-700",
            icon: "text-violet-600",
            headerBg: "bg-violet-500/10",
        },
    }

    const hoverTextClasses = {
        red: "hover:text-red-700",
        orange: "hover:text-orange-700",
        yellow: "hover:text-yellow-700",
        green: "hover:text-green-700",
        blue: "hover:text-blue-700",
        indigo: "hover:text-indigo-700",
        violet: "hover:text-violet-700",
    }

    const currentTheme = themeStyles[themeColor] || themeStyles.blue
    const currentGradient = gradientStyles[themeColor] || gradientStyles.blue
    const currentHoverText = hoverTextClasses[themeColor] || hoverTextClasses.blue

    const tabs = [
        { id: "projects", label: "Project Master" },
        { id: "assignments", label: "Project Assignments" },
        { id: "timesheets", label: "My Timesheets" },
        { id: "approvals", label: "Timesheet Approvals" },
    ]

    // --- State Mockups ---
    const [projects, setProjects] = useState([
        { id: 1, name: "Website Redesign", description: "Revamp the corporate website", status: "Active" },
        { id: 2, name: "API Migration", description: "Move to new GraphQL API", status: "Active" },
        { id: 3, name: "HRMS System", description: "Internal HR management system", status: "Active" },
        { id: 4, name: "Mobile App", description: "Customer facing mobile application", status: "Closed" },
        { id: 5, name: "Cloud Infrastructure", description: "AWS migration project", status: "Active" },
        { id: 6, name: "Data Warehousing", description: "Setup data warehouse for analytics", status: "Active" },
        { id: 7, name: "Security Audit", description: "Annual security compliance audit", status: "Closed" },
        { id: 8, name: "AI Integration", description: "Integrate AI features into product", status: "Active" },
    ])
    const [assignments, setAssignments] = useState([
        { id: 1, employee: "John Doe", project: "Website Redesign", allocation: 50, startDate: "2023-10-01", endDate: "2023-12-31", status: "Active" },
        { id: 2, employee: "Jane Smith", project: "API Migration", allocation: 100, startDate: "2023-09-15", endDate: "2024-03-30", status: "Active" },
        { id: 3, employee: "Mike Johnson", project: "HRMS System", allocation: 75, startDate: "2023-11-01", endDate: "2024-06-30", status: "Active" },
        { id: 4, employee: "Sarah Wilson", project: "Cloud Infrastructure", allocation: 40, startDate: "2023-10-15", endDate: "2023-12-15", status: "Active" },
        { id: 5, employee: "David Brown", project: "Mobile App", allocation: 100, startDate: "2023-08-01", endDate: "2023-11-30", status: "Closed" },
        { id: 6, employee: "John Doe", project: "AI Integration", allocation: 50, startDate: "2024-01-01", endDate: "2024-06-30", status: "Active" },
        { id: 7, employee: "Emily Davis", project: "Data Warehousing", allocation: 60, startDate: "2023-09-01", endDate: "2024-02-28", status: "Active" },
    ])
    const [timesheets, setTimesheets] = useState([
        { id: 1, employee: "John Doe", project: "Website Redesign", date: "2023-10-25", hours: 4, description: "Frontend Layout", status: "Pending" },
        { id: 2, employee: "John Doe", project: "AI Integration", date: "2023-10-25", hours: 4, description: "Research models", status: "Approved" },
        { id: 3, employee: "Jane Smith", project: "API Migration", date: "2023-10-24", hours: 8, description: "Schema design", status: "Approved" },
        { id: 4, employee: "Mike Johnson", project: "HRMS System", date: "2023-10-26", hours: 7, description: "Database optimization", status: "Submitted" },
        { id: 5, employee: "Sarah Wilson", project: "Cloud Infrastructure", date: "2023-10-26", hours: 5, description: "S3 bucket config", status: "Returned" },
        { id: 6, employee: "John Doe", project: "Website Redesign", date: "2023-10-26", hours: 6, description: "Responsive fix", status: "Pending" },
        { id: 7, employee: "David Brown", project: "Mobile App", date: "2023-10-23", hours: 8, description: "Login flow", status: "Rejected" },
        { id: 8, employee: "Emily Davis", project: "Data Warehousing", date: "2023-10-25", hours: 8, description: "ETL scripts", status: "Submitted" },
        { id: 9, employee: "Mike Johnson", project: "HRMS System", date: "2023-10-27", hours: 8, description: "API endpoints", status: "Pending" },
        { id: 10, employee: "Jane Smith", project: "API Migration", date: "2023-10-27", hours: 8, description: "Testing resolvers", status: "Submitted" },
    ])
    const [activeTab, setActiveTab] = useState("projects")
    const [timesheetViewMode, setTimesheetViewMode] = useState("list")
    const [createViewDay, setCreateViewDay] = useState("Monday")
    const [weeklyRows, setWeeklyRows] = useState({
        "Monday": [{ id: 1, projectId: "", taskId: "", category: "", description: "", isOvertime: false, hours: "" }],
        "Tuesday": [{ id: 2, projectId: "", taskId: "", category: "", description: "", isOvertime: false, hours: "" }],
        "Wednesday": [{ id: 3, projectId: "", taskId: "", category: "", description: "", isOvertime: false, hours: "" }],
        "Thursday": [{ id: 4, projectId: "", taskId: "", category: "", description: "", isOvertime: false, hours: "" }],
        "Friday": [{ id: 5, projectId: "", taskId: "", category: "", description: "", isOvertime: false, hours: "" }],
        "Saturday": [{ id: 6, projectId: "", taskId: "", category: "", description: "", isOvertime: false, hours: "" }],
        "Sunday": [{ id: 7, projectId: "", taskId: "", category: "", description: "", isOvertime: false, hours: "" }],
    })

    const [timesheetStartDate, setTimesheetStartDate] = useState("2026-02-02")
    const [timesheetEndDate, setTimesheetEndDate] = useState("2026-02-08")

    const handleStartDateChange = (e) => {
        const start = new Date(e.target.value)
        if (isNaN(start.getTime())) return

        setTimesheetStartDate(e.target.value)

        // Calculate End Date (Start + 6 days)
        const end = new Date(start)
        end.setDate(start.getDate() + 6)
        setTimesheetEndDate(end.toISOString().split('T')[0])
    }

    // Derived date calculation for Create View
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    const offset = days.indexOf(createViewDay)
    let viewDateStr = "01 Feb"
    let viewDateFullStr = "01 Feb 2026"

    if (timesheetStartDate && offset !== -1) {
        const [y, m, d] = timesheetStartDate.split('-').map(Number)
        const date = new Date(y, m - 1, d + offset)
        viewDateStr = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
        viewDateFullStr = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    }

    const handleAddRow = () => {
        const newRow = { id: Date.now(), projectId: "", taskId: "", category: "", description: "", isOvertime: false, hours: "" }
        setWeeklyRows(prev => ({
            ...prev,
            [createViewDay]: [...(prev[createViewDay] || []), newRow]
        }))
    }

    const handleRemoveRow = (id) => {
        setWeeklyRows(prev => ({
            ...prev,
            [createViewDay]: prev[createViewDay].filter(row => row.id !== id)
        }))
    }

    const handleUpdateRow = (id, field, value) => {
        setWeeklyRows(prev => ({
            ...prev,
            [createViewDay]: prev[createViewDay].map(row =>
                row.id === id ? { ...row, [field]: value } : row
            )
        }))
    }

    // Calculations for totals
    const currentDayRows = weeklyRows[createViewDay] || []
    const totalGeneralHours = currentDayRows
        .filter(r => !r.isOvertime)
        .reduce((sum, r) => sum + (parseFloat(r.hours) || 0), 0)
        .toFixed(2)

    const totalOvertimeHours = currentDayRows
        .filter(r => r.isOvertime)
        .reduce((sum, r) => sum + (parseFloat(r.hours) || 0), 0)
        .toFixed(2)

    // --- CRUD & Handlers for Project Master ---
    const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false)
    const [currentProject, setCurrentProject] = useState(null)

    // Close Confirmation State
    const [isCloseConfirmDialogOpen, setIsCloseConfirmDialogOpen] = useState(false)
    const [projectToCloseId, setProjectToCloseId] = useState(null)

    const dispatch = useDispatch()


    ////////////////////////-----------------------//////////////////////////////


    const [projectForm, setProjectForm] = useState({

        name: "",
        description: "",
        resources: [
            {
                employeeId: "",
                availability: "",
                times: ""
            }
        ],
        status: "active",
    })

    const ProjectMasterData = useSelector((state) => state.ProjectMasterReduceer)
    const ProjectResorceData = useSelector((state) => state.ProjectResourceReduceer)


    const handleProjectFormChange = (e) => {
        const { name, value } = e.target
        setProjectForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleResourceChange = (index, field, value) => {
        const updated = [...projectForm.resources]
        updated[index][field] = value

        setProjectForm(prev => ({
            ...prev,
            resources: updated
        }))
    }


    const handleAddResource = () => {
        setProjectForm(prev => ({
            ...prev,
            resources: [
                ...prev.resources,
                { employeeId: "", availability: "", times: "" }
            ]
        }))
    }

    const handleRemoveResource = (index) => {
        const updated = [...projectForm.resources]
        updated.splice(index, 1)

        setProjectForm(prev => ({
            ...prev,
            resources: updated
        }))
    }

    const handleSaveProject = (e) => {
        e.preventDefault()


        for (let i = 0; i < projectForm.resources.length; i++) {
            const resource = projectForm.resources[i];

            const hours = Number(resource.times);

            if (!resource.employeeId) {
                alert(`Select employee in row ${i + 1}`);
                return;
            }

            if (!resource.availability) {
                alert(`Select availability in row ${i + 1}`);
                return;
            }

            if (!hours || hours <= 0) {
                alert(`Enter valid hours in row ${i + 1}`);
                return;
            }

            if (resource.availability === "daily" && hours > 24) {
                alert(`Daily hours cannot exceed 24 (Row ${i + 1})`);
                return;
            }

            if (resource.availability === "weekly" && hours > 168) {
                alert(`Weekly hours cannot exceed 168 (Row ${i + 1})`);
                return;
            }

            if (resource.availability === "monthly" && hours > 720) {
                alert(`Monthly hours cannot exceed 720 (Row ${i + 1})`);
                return;
            }
        }

        dispatch(HandlePostProjectMaster({
            apiroute: "CREATE",
            data: projectForm
        }))

        setProjectForm({
            name: "",
            description: "",
            resources: []
        })
        setIsProjectDialogOpen(false)

    }


    useEffect(() => {
        dispatch(HandleGetHREmployees({ apiroute: "GETALL" }))
    }, [])


    useEffect(() => {
        dispatch(HandleGetProjectMaster({ apiroute: "GETALL" }));
    }, [dispatch]);


    useEffect(() => {
        if (ProjectMasterData.fetchData) {
            dispatch(HandleGetProjectMaster({ apiroute: "GETALL" }));
        }
    }, [ProjectMasterData.fetchData, dispatch]);


    useEffect(() => {
        if (ProjectResorceData.fetchData) {
            dispatch(HandleGetProjectMaster({ apiroute: "GETALL" }));

            dispatch(clearFetchData())
        }
    }, [ProjectResorceData.fetchData, dispatch]);




    // ---------------------------------- //_--------------------------------------


    const openCloseConfirmation = (id) => {
        setProjectToCloseId(id)
        setIsCloseConfirmDialogOpen(true)
    }

    const confirmCloseProject = () => {
        if (projectToCloseId) {
            setProjects(projects.map(p => p.id === projectToCloseId ? { ...p, status: "Closed" } : p))
            setProjectToCloseId(null)
            setIsCloseConfirmDialogOpen(false)
        }
    }



    // --- CRUD & Handlers for Project Assignment ---
    const [isAssignmentDialogOpen, setIsAssignmentDialogOpen] = useState(false)
    const [currentAssignment, setCurrentAssignment] = useState(null)


    const handleSaveAssignment = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const allocation = parseInt(formData.get("allocation"))


        if (allocation < 1 || allocation > 100) {
            alert("Allocation must be between 1 and 100")
            return
        }


        const newAssignment = {
            id: currentAssignment ? currentAssignment.id : Date.now(),
            employee: formData.get("employee"),
            project: formData.get("project"),
            allocation: allocation,
            startDate: formData.get("startDate"),
            endDate: formData.get("endDate"),
            status: currentAssignment ? currentAssignment.status : "Active"
        }

        if (new Date(newAssignment.startDate) > new Date(newAssignment.endDate)) {
            alert("Start Date cannot be after End Date")
            return
        }

        if (currentAssignment) {
            setAssignments(assignments.map(a => a.id === newAssignment.id ? newAssignment : a))
        } else {
            setAssignments([...assignments, newAssignment])
        }
        setIsAssignmentDialogOpen(false)
        setCurrentAssignment(null)
    }

    const [isAssignmentCloseConfirmDialogOpen, setIsAssignmentCloseConfirmDialogOpen] = useState(false)
    const [assignmentToCloseId, setAssignmentToCloseId] = useState(null)

    const openAssignmentCloseConfirmation = (id) => {
        setAssignmentToCloseId(id)
        setIsAssignmentCloseConfirmDialogOpen(true)
    }

    const confirmCloseAssignment = () => {
        if (assignmentToCloseId) {
            setAssignments(assignments.map(a => a.id === assignmentToCloseId ? { ...a, status: "Closed", endDate: new Date().toISOString().split('T')[0] } : a))
            setAssignmentToCloseId(null)
            setIsAssignmentCloseConfirmDialogOpen(false)
        }
    }






    // --- CRUD & Handlers for Daily Timesheet ---
    const [isTimeEntryDialogOpen, setIsTimeEntryDialogOpen] = useState(false)
    const [currentTimeEntry, setCurrentTimeEntry] = useState(null)
    const ATTENDANCE_NET_HOURS = 8 // Configurable mock

    const handleSaveTimeEntry = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const hours = parseFloat(formData.get("hours"))
        const date = formData.get("date")

        // Validation: Sum hours <= attendance net hours
        // Calculate existing hours for this date (excluding current entry if editing)
        const existingHours = timesheets
            .filter(t => t.date === date && t.employee === "John Doe" && (!currentTimeEntry || t.id !== currentTimeEntry.id)) // Assuming "John Doe" is current user
            .reduce((sum, t) => sum + t.hours, 0)

        if (existingHours + hours > ATTENDANCE_NET_HOURS) {
            alert(`Total hours for ${date} cannot exceed ${ATTENDANCE_NET_HOURS}. Current total: ${existingHours}`)
            return
        }

        const newEntry = {
            id: currentTimeEntry ? currentTimeEntry.id : Date.now(),
            employee: "John Doe", // Mock current user
            project: formData.get("project"),
            date: date,
            hours: hours,
            description: formData.get("description"),
            status: currentTimeEntry ? currentTimeEntry.status : "Pending", // Keep status if editing, else default Pending
        }
        // Assuming if edited before approval, it stays pending or resets to pending if returned? 
        // Logic says "Edit time entry (before approval)". So we allow edit only if pending.

        if (currentTimeEntry) {
            setTimesheets(timesheets.map(t => t.id === newEntry.id ? newEntry : t))
        } else {
            setTimesheets([...timesheets, newEntry])
        }
        setIsTimeEntryDialogOpen(false)
        setCurrentTimeEntry(null)
    }

    const [isCancelEntryConfirmDialogOpen, setIsCancelEntryConfirmDialogOpen] = useState(false)
    const [entryToCancelId, setEntryToCancelId] = useState(null)

    const openCancelEntryConfirmation = (id) => {
        setEntryToCancelId(id)
        setIsCancelEntryConfirmDialogOpen(true)
    }

    const HREmployeesState = useSelector((state) => state.HREmployeesPageReducer)

    const confirmCancelEntry = () => {
        if (entryToCancelId) {
            setTimesheets(timesheets.filter(t => t.id !== entryToCancelId))
            setEntryToCancelId(null)
            setIsCancelEntryConfirmDialogOpen(false)
        }
    }

    const handleSubmitTimeEntry = (id) => {
        setTimesheets(timesheets.map(t => t.id === id ? { ...t, status: "Submitted" } : t))
    }


    // --- Handlers for Timesheet Approval ---
    const handleApproval = (id, newStatus) => {
        setTimesheets(timesheets.map(t => t.id === id ? { ...t, status: newStatus } : t))
    }


    const actionButtonBase = "btn-sm text-md border-2 min-[250px]:px-2 min-[250px]:py-1 sm:px-1 sm:py-0.5 xl:px-2 xl:py-1 rounded-md transition-colors"


    // --- Table Columns ---
    // const projectColumns = useMemo(() => [
    //     { accessorKey: "name", header: "Project Name", meta: { headerAlign: "left" } },
    //     { accessorKey: "description", header: "Description", meta: { headerAlign: "left" } },
    //     {
    //         accessorKey: "status",
    //         header: "Status",
    //         cell: ({ row }) => (
    //             <Badge variant={row.original.status === "Active" ? "default" : "secondary"} className={row.original.status === "Active" ? currentTheme.badge : ""}>
    //                 {row.original.status}
    //             </Badge>
    //         )
    //     },
    //     {
    //         id: "actions",
    //         header: "Actions",
    //         meta: { headerAlign: "left" },
    //         cell: ({ row }) => (
    //             <div className="flex justify-start items-center gap-1 xl:gap-2">
    //                 <TooltipProvider>
    //                     <Tooltip>
    //                         <TooltipTrigger asChild>
    //                             <button className={`${actionButtonBase} border-green-600 text-green-600 hover:bg-green-600 hover:text-white`} onClick={() => { setCurrentProject(row.original); setIsProjectDialogOpen(true); }}>
    //                                 <Pencil className="h-4 w-4" />
    //                             </button >
    //                         </TooltipTrigger >
    //                         <TooltipContent>
    //                             <p>Edit Project</p>
    //                         </TooltipContent>
    //                     </Tooltip >
    //                 </TooltipProvider >
    //                 {
    //                     row.original.status === "Active" && (
    //                         <TooltipProvider>
    //                             <Tooltip>
    //                                 <TooltipTrigger asChild>
    //                                     <button className={`${actionButtonBase} border-red-600 text-red-600 hover:bg-red-600 hover:text-white`} onClick={() => openCloseConfirmation(row.original.id)}>
    //                                         <XCircle className="h-4 w-4" />
    //                                     </button>
    //                                 </TooltipTrigger>
    //                                 <TooltipContent>
    //                                     <p>Close Project</p>
    //                                 </TooltipContent>
    //                             </Tooltip>
    //                         </TooltipProvider>
    //                     )
    //                 }
    //             </div >
    //         )
    //     }
    // ], [currentTheme])

    const assignmentColumns = useMemo(() => [
        { accessorKey: "employee", header: "Employee", meta: { headerAlign: "left" } },
        { accessorKey: "project", header: "Project", meta: { headerAlign: "left" } },
        { accessorKey: "allocation", header: "Allocation", cell: ({ getValue }) => `${getValue()}%` },
        { accessorKey: "startDate", header: "Start Date" },
        { accessorKey: "endDate", header: "End Date" },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => (
                <Badge variant={row.original.status === "Active" ? "default" : "secondary"} className={row.original.status === "Active" ? currentTheme.badge : ""}>
                    {row.original.status}
                </Badge>
            )
        },
        {
            id: "actions",
            header: "Actions",
            meta: { headerAlign: "left" },
            cell: ({ row }) => (
                <div className="flex justify-start items-center gap-1 xl:gap-2">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button className={`${actionButtonBase} border-green-600 text-green-600 hover:bg-green-600 hover:text-white`} onClick={() => { setCurrentAssignment(row.original); setIsAssignmentDialogOpen(true); }}>
                                    <Pencil className="h-4 w-4" />
                                </button >
                            </TooltipTrigger >
                            <TooltipContent>
                                <p>Edit Assignment</p>
                            </TooltipContent>
                        </Tooltip >
                    </TooltipProvider >
                    {
                        row.original.status === "Active" && (
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button className={`${actionButtonBase} border-red-600 text-red-600 hover:bg-red-600 hover:text-white`} onClick={() => openAssignmentCloseConfirmation(row.original.id)}>
                                            <XCircle className="h-4 w-4" />
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Close Assignment</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        )
                    }
                </div >
            )
        }
    ], [currentTheme])

    const timesheetColumns = useMemo(() => [
        { accessorKey: "date", header: "Date", meta: { headerAlign: "left" } },
        { accessorKey: "project", header: "Project", meta: { headerAlign: "left" }, cell: ({ row }) => <div className="font-medium">{row.original.project}</div> },
        { accessorKey: "description", header: "Description", meta: { headerAlign: "left" } },
        { accessorKey: "hours", header: "Hours" },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => (
                <Badge
                    variant="outline"
                    className={`border-0 ${row.original.status === "Approved" ? "bg-green-100 text-green-700" :
                        row.original.status === "Rejected" ? "bg-red-100 text-red-700" :
                            "bg-slate-100 text-slate-700"
                        }`}
                >
                    {row.original.status}
                </Badge>
            )
        },
        {
            id: "actions",
            header: "Actions",
            meta: { headerAlign: "left" },
            cell: ({ row }) => (
                <div className="flex justify-start items-center gap-1 xl:gap-2">
                    {row.original.status === "Pending" && (
                        <>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button className={`${actionButtonBase} border-green-600 text-green-600 hover:bg-green-600 hover:text-white`} onClick={() => { setCurrentTimeEntry(row.original); setIsTimeEntryDialogOpen(true); }}>
                                            <Pencil className="h-4 w-4" />
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Edit Entry</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button className={`${actionButtonBase} border-green-600 text-green-600 hover:bg-green-600 hover:text-white`} onClick={() => handleSubmitTimeEntry(row.original.id)}>
                                            <FileText className="h-4 w-4" />
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Submit Entry</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button className={`${actionButtonBase} border-red-600 text-red-600 hover:bg-red-600 hover:text-white`} onClick={() => openCancelEntryConfirmation(row.original.id)}>
                                            <XCircle className="h-4 w-4" />
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Cancel Entry</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </>
                    )
                    }
                    {
                        row.original.status === "Returned" && (
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <button className={`${actionButtonBase} border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white`} onClick={() => { setCurrentTimeEntry(row.original); setIsTimeEntryDialogOpen(true); }}>
                                            <RefreshCcw className="h-4 w-4" />
                                        </button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Resubmit Entry</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        )
                    }
                </div >
            )
        }
    ], [currentTheme])

    const approvalColumns = useMemo(() => [
        { accessorKey: "employee", header: "Employee", meta: { headerAlign: "left" }, cell: ({ row }) => <div className="font-medium">{row.original.employee}</div> },
        { accessorKey: "date", header: "Date", meta: { headerAlign: "left" } },
        { accessorKey: "project", header: "Project", meta: { headerAlign: "left" } },
        { accessorKey: "hours", header: "Hours" },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => (
                <Badge variant="secondary">Submitted</Badge>
            )
        },
        {
            id: "actions",
            header: "Actions",
            meta: { headerAlign: "left" },
            cell: ({ row }) => (
                <div className="flex justify-start items-center gap-1 xl:gap-2">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button className={`${actionButtonBase} border-green-600 text-green-600 hover:bg-green-600 hover:text-white`} onClick={() => handleApproval(row.original.id, "Approved")}>
                                    Approve
                                </button >
                            </TooltipTrigger >
                            <TooltipContent>
                                <p>Approve Timesheet</p>
                            </TooltipContent>
                        </Tooltip >
                    </TooltipProvider >
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button className={`${actionButtonBase} border-red-600 text-red-600 hover:bg-red-600 hover:text-white`} onClick={() => handleApproval(row.original.id, "Rejected")}>
                                    Reject
                                </button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Reject Timesheet</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button className={`${actionButtonBase} border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white`} onClick={() => handleApproval(row.original.id, "Returned")}>
                                    Return
                                </button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Return for Correction</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div >
            )
        }
    ], [currentTheme])

    return (
        <div className="w-full mx-auto my-6 mt-2 flex flex-col gap-3 h-[94%] overflow-hidden">
            {/* Header matches Employees page style */}
            <div className="flex justify-between items-center md:pe-5">
                <div className="flex items-center gap-3 mt-3">
                    <div className={`p-2 ${currentTheme.headerBg} rounded-lg`}>
                        <FolderKanban className={`w-5 h-5 ${currentTheme.icon}`} />
                    </div>
                    <h1 className="text-xl font-bold text-slate-800">Projects & Timesheets</h1>
                </div>

                <div className="mt-3">
                    {activeTab === "projects" && (
                        <button type="button" onClick={() => { setCurrentProject(null); setIsProjectDialogOpen(true); }} className={`bg-gradient-to-r ${currentGradient} md:px-3 flex md:py-2 md:text-[16px] h-[40px] min-[250px]:px-2 min-[250px]:py-1 min-[250px]:text-sm text-white font-[600] rounded-lg transition-all shadow-md hover:shadow-lg`}>
                            + Create Project
                        </button>
                    )}
                    {activeTab === "assignments" && (
                        <button type="button" onClick={() => { setCurrentAssignment(null); setIsAssignmentDialogOpen(true); }} className={`bg-gradient-to-r ${currentGradient} md:px-3 flex md:py-2 md:text-[16px] h-[40px] min-[250px]:px-2 min-[250px]:py-1 min-[250px]:text-sm text-white font-[600] rounded-lg transition-all shadow-md hover:shadow-lg`}>
                            + Assign Employee
                        </button>
                    )}
                    {activeTab === "timesheets" && (
                        <div className="flex items-center gap-4">
                            <button type="button" onClick={() => { setCurrentTimeEntry(null); setIsTimeEntryDialogOpen(true); }} className={`bg-gradient-to-r ${currentGradient} md:px-3 flex md:py-2 md:text-[16px] h-[40px] min-[250px]:px-2 min-[250px]:py-1 min-[250px]:text-sm text-white font-[600] rounded-lg transition-all shadow-md hover:shadow-lg`}>
                                + Log Time
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-hidden p-0">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="tabs-container bg-white rounded-lg md:pe-3 h-full flex flex-col">
                    <TabsList themeColor={themeColor} className="ml-0 w-full justify-start border-b border-slate-200 bg-transparent p-0 mb-4 shrink-0 flex-nowrap">
                        {tabs.map((tab) => (
                            <TabsTrigger key={tab.id} value={tab.id}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    {/* --- PROJECT MASTER TAB --- */}
                    <TabsContent value="projects" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <Dialog open={isProjectDialogOpen} onOpenChange={setIsProjectDialogOpen}>
                            <DialogContent className="w-full max-w-2xl sm:max-w-3xl lg:max-w-4xl">
                                <DialogHeader>
                                    <DialogTitle>{currentProject ? "Edit Project" : "Create Project"}</DialogTitle>
                                    <DialogDescription>
                                        {currentProject ? "Update project details below." : "Enter project details to create a new project."}
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="name">Project Name</Label>
                                        <Input
                                            name="name"
                                            value={projectForm.name}
                                            onChange={handleProjectFormChange}
                                            className={currentTheme.input}
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="description">Description</Label>
                                        <Input
                                            name="description"
                                            value={projectForm.description}
                                            onChange={handleProjectFormChange}
                                            className={currentTheme.input} />
                                    </div>


                                    {projectForm?.resources?.map((res, index) => (
                                        <div className="grid grid-cols-4 gap-2">

                                            <div>
                                                <Label htmlFor="Resource">Resource Allocation</Label>
                                                <select name="resource" value={res.employeeId}
                                                    onChange={(e) =>
                                                        handleResourceChange(index, "employeeId", e.target.value)
                                                    }>

                                                    <option value="">select resource</option>
                                                    {HREmployeesState?.data?.map((emp) => {
                                                        const lastExperience = emp?.EmpExperience?.[emp.EmpExperience.length - 1];

                                                        return (
                                                            <option key={emp._id} value={emp._id}>
                                                                {emp.firstname} {emp.lastname}
                                                                {lastExperience ? ` - ${lastExperience.designation}` : " - Fresher"}
                                                            </option>
                                                        );
                                                    })}

                                                </select>
                                            </div>

                                            <div>
                                                <Label htmlFor="Availability">Availability</Label><br />
                                                <select name="availability" className={currentTheme.input} value={res.availability}
                                                    onChange={(e) =>
                                                        handleResourceChange(index, "availability", e.target.value)
                                                    }>

                                                    <option value="">Select Avalibility </option>
                                                    <option value="daily">Daily</option>
                                                    <option value="weekly">weekly</option>
                                                    <option value="monthly">monthly</option>
                                                </select>
                                            </div>


                                            <div>
                                                <Label htmlFor="Times">Times(Hours)</Label>
                                                <Input
                                                    type="number"
                                                    name="times"
                                                    value={res.startDate}
                                                    onChange={(e) =>
                                                        handleResourceChange(index, "times", e.target.value)
                                                    }
                                                    className={currentTheme.input}
                                                />
                                            </div>

                                            <button className="text-red-600" onClick={() => handleRemoveResource(index)}>
                                                Remove
                                            </button>

                                        </div>
                                    )

                                    )}

                                    <button onClick={handleAddResource}>+ Add Resource</button>


                                    <div>
                                        <Label htmlFor="status">status</Label><br />
                                        <select name="status" value={projectForm.status}
                                            onChange={handleProjectFormChange}>

                                            <option value="">Select status </option>
                                            <option value="not_started">Not Started</option>
                                            <option value="in_progress">in progress</option>
                                            <option value="completed">completed</option>
                                            <option value="active">active</option>
                                            <option value="pause">pause</option>
                                            <option value="closed">closed</option>
                                        </select>
                                    </div>
                                </div>

                                <DialogFooter>
                                    <Button type="submit" onClick={handleSaveProject} className={currentTheme.button}>Save</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>

                        {/* <ReusableTable data={projects} columns={projectColumns} themeColor={themeColor} /> */}

                        <div className="departments-data overflow-auto md:pe-5">
                            <ProjectMasterTable
                                data={ProjectMasterData.data}
                            // pagination={HRCityState.pagination}
                            // onPageChange={handlePageChange}
                            // onSortChange={handleSortChange}
                            // sortBy={sortBy}
                            // sortOrder={sortOrder}
                            // themeColor={themeColor}
                            />
                        </div>


                        <Dialog open={isCloseConfirmDialogOpen} onOpenChange={setIsCloseConfirmDialogOpen}>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Confirm Project Closure</DialogTitle>
                                    <DialogDescription>
                                        Are you sure you want to close this project? This action cannot be undone immediately (requires admin).
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setIsCloseConfirmDialogOpen(false)}>Cancel</Button>
                                    <Button variant="destructive" onClick={confirmCloseProject} className="bg-red-600 hover:bg-red-700">Confirm Close</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </TabsContent>

                    {/* --- PROJECT ASSIGNMENT TAB --- */}
                    <TabsContent value="assignments" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <Dialog open={isAssignmentDialogOpen} onOpenChange={setIsAssignmentDialogOpen}>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>{currentAssignment ? "Update Assignment" : "Assign Employee"}</DialogTitle>
                                </DialogHeader>
                                <form onSubmit={handleSaveAssignment}>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="employee">Employee</Label>
                                            <Input id="employee" name="employee" defaultValue={currentAssignment?.employee || "John Doe"} required readOnly={!!currentAssignment} className={currentTheme.input} /> {/* Mock Employee Selection */}
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="project">Project</Label>
                                            <Select name="project" defaultValue={currentAssignment?.project}>
                                                <SelectTrigger className={currentTheme.input}>
                                                    <SelectValue placeholder="Select Project" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {projects.filter(p => p.status === "Active").map(p => (
                                                        <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="allocation">Allocation % (1-100)</Label>
                                            <Input id="allocation" name="allocation" type="number" min="1" max="100" defaultValue={currentAssignment?.allocation} required className={currentTheme.input} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="grid gap-2">
                                                <Label htmlFor="startDate">Start Date</Label>
                                                <Input id="startDate" name="startDate" type="date" defaultValue={currentAssignment?.startDate} required className={currentTheme.input} />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label htmlFor="endDate">End Date</Label>
                                                <Input id="endDate" name="endDate" type="date" defaultValue={currentAssignment?.endDate} required className={currentTheme.input} />
                                            </div>
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button type="submit" className={currentTheme.button}>Save</Button>
                                    </DialogFooter>
                                </form>
                            </DialogContent>
                        </Dialog>

                        <ReusableTable data={assignments} columns={assignmentColumns} themeColor={themeColor} tableClassName="!border-0" />

                        <Dialog open={isAssignmentCloseConfirmDialogOpen} onOpenChange={setIsAssignmentCloseConfirmDialogOpen}>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Confirm Close Assignment</DialogTitle>
                                    <DialogDescription>
                                        Are you sure you want to close this assignment? This will mark it as closed and set the end date to today.
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setIsAssignmentCloseConfirmDialogOpen(false)}>Cancel</Button>
                                    <Button variant="destructive" onClick={confirmCloseAssignment} className="bg-red-600 hover:bg-red-700">Confirm Close</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </TabsContent>

                    {/* --- DAILY TIMESHEET TAB --- */}
                    <TabsContent value="timesheets" className="flex-1 overflow-auto flex flex-col h-full m-0 data-[state=inactive]:hidden data-[state=active]:flex w-full">
                        {timesheetViewMode === "list" ? (
                            <div className="flex flex-col h-full gap-4">
                                <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                                    <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                        <CheckCircle className="w-5 h-5 text-green-600" />
                                        My Approved Timesheets
                                    </h2>
                                    <div className="flex items-center gap-3">

                                        <button
                                            type="button"
                                            onClick={() => setTimesheetViewMode("create")}
                                            className={`bg-gradient-to-r ${currentGradient} md:px-3 flex md:py-2 md:text-[16px] h-[40px] min-[250px]:px-2 min-[250px]:py-1 min-[250px]:text-sm text-white font-[600] rounded-lg transition-all shadow-md hover:shadow-lg`}
                                        >
                                            + Create
                                        </button>
                                    </div>
                                </div>

                                <Dialog open={isTimeEntryDialogOpen} onOpenChange={setIsTimeEntryDialogOpen}>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>{currentTimeEntry ? "Edit Time Entry" : "Create Time Entry"}</DialogTitle>
                                        </DialogHeader>
                                        <form onSubmit={handleSaveTimeEntry}>
                                            <div className="grid gap-4 py-4">
                                                <div className="grid gap-2">
                                                    <Label htmlFor="date">Date</Label>
                                                    <Input id="date" name="date" type="date" defaultValue={currentTimeEntry?.date || new Date().toISOString().split('T')[0]} required className={currentTheme.input} />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label htmlFor="project">Project</Label>
                                                    <Select name="project" defaultValue={currentTimeEntry?.project}>
                                                        <SelectTrigger className={currentTheme.input}>
                                                            <SelectValue placeholder="Select Project" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {assignments.filter(a => a.employee === "John Doe" && a.status === "Active").map(a => (
                                                                <SelectItem key={a.id} value={a.project}>{a.project}</SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label htmlFor="hours">Hours</Label>
                                                    <Input id="hours" name="hours" type="number" step="0.5" defaultValue={currentTimeEntry?.hours} required className={currentTheme.input} />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label htmlFor="description">Description</Label>
                                                    <Input id="description" name="description" defaultValue={currentTimeEntry?.description} className={currentTheme.input} />
                                                </div>
                                            </div>
                                            <DialogFooter>
                                                <Button type="submit" className={currentTheme.button}>Save</Button>
                                            </DialogFooter>
                                        </form>
                                    </DialogContent>
                                </Dialog>

                                <div className="flex-1 overflow-auto">
                                    <ReusableTable
                                        data={timesheets.filter(t => t.employee === "John Doe")}
                                        columns={timesheetColumns}
                                        themeColor={themeColor}
                                        tableClassName="!border-0"
                                    />
                                </div>

                                <Dialog open={isCancelEntryConfirmDialogOpen} onOpenChange={setIsCancelEntryConfirmDialogOpen}>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Confirm Cancel Entry</DialogTitle>
                                            <DialogDescription>
                                                Are you sure you want to Cancel this time entry? This action cannot be undone.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <DialogFooter>
                                            <Button variant="outline" onClick={() => setIsCancelEntryConfirmDialogOpen(false)}>Cancel</Button>
                                            <Button variant="destructive" onClick={confirmCancelEntry} className="bg-red-600 hover:bg-red-700">Confirm Cancel</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        ) : (
                            <div className="flex flex-col h-full gap-4 p-2 bg-slate-50 rounded-lg overflow-y-auto">
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setTimesheetViewMode("list")}
                                        className="hover:bg-slate-200"
                                    >
                                        <ArrowLeft className="w-4 h-4 mr-1" />
                                        Back
                                    </Button>
                                    <h2 className="text-xl font-bold text-slate-800">Create Weekly Timesheet</h2>
                                </div>

                                <Card className="shadow-sm border-slate-200">
                                    <CardContent className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-slate-500">Employee</span>
                                            <span className="font-semibold text-slate-800">Akash Padhiyar</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-slate-500">Timesheet Period</span>
                                            <div className="flex items-center gap-2">
                                                <Input
                                                    type="date"
                                                    value={timesheetStartDate}
                                                    onChange={handleStartDateChange}
                                                    className="outline-none h-8 md:w-[140px] text-xs font-semibold text-slate-800 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
                                                />
                                                <span className="text-slate-400">-</span>
                                                <Input
                                                    type="date"
                                                    value={timesheetEndDate}
                                                    readOnly
                                                    className="outline-none h-8 md:w-[140px] text-xs font-semibold text-slate-800 bg-slate-100 cursor-not-allowed focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-slate-500">Department</span>
                                            <span className="font-semibold text-slate-800">Marketing / Technology Services</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-slate-500">{createViewDay} Total General Hours</span>
                                            <span className="font-semibold text-blue-600">{totalGeneralHours}</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-slate-500">{createViewDay} Total Overtime Hours</span>
                                            <span className="font-semibold text-orange-600">{totalOvertimeHours}</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-slate-500">User Name</span>
                                            <span className="font-semibold text-slate-800">Akash Padhiyar</span>
                                        </div>
                                    </CardContent>
                                </Card>

                                <div className="flex gap-2 border-b border-slate-200 pb-2">
                                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                                        <button
                                            key={day}
                                            type="button"
                                            onClick={() => setCreateViewDay(day)}
                                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all border ${createViewDay === day
                                                ? `bg-gradient-to-r ${currentGradient} text-white border-transparent shadow-md`
                                                : `bg-white text-gray-600 ${currentHoverText} hover:bg-slate-50 border-transparent hover:border-slate-200`
                                                }`}
                                        >
                                            {day}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex-1 bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
                                    {(() => {
                                        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
                                        const offset = days.indexOf(createViewDay)
                                        let viewDateStr = ""
                                        let viewDateFullStr = ""

                                        if (timesheetStartDate && offset !== -1) {
                                            const [y, m, d] = timesheetStartDate.split('-').map(Number)
                                            const date = new Date(y, m - 1, d + offset)

                                            viewDateStr = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
                                            viewDateFullStr = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                                        }

                                        return (
                                            <>
                                                <h3 className="font-semibold mb-4 text-slate-700">
                                                    Time Entries for {createViewDay}, {viewDateStr}
                                                </h3>

                                                <div className="overflow-x-auto">
                                                    <table className="w-full text-sm text-left">
                                                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                                                            <tr>
                                                                <th className="px-2 py-3">Date</th>
                                                                <th className="px-2 py-3">Category</th>
                                                                <th className="px-2 py-3">Project</th>
                                                                <th className="px-2 py-3">Project Task</th>
                                                                <th className="px-2 py-3">Description</th>
                                                                <th className="px-2 py-3">Is Overtime</th>
                                                                <th className="px-2 py-3">Hours</th>
                                                                <th className="px-2 py-3 w-[50px]">Actions</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {currentDayRows.map((row) => (
                                                                <tr key={row.id} className="border-b">
                                                                    <td className="px-2 py-2 font-medium text-slate-900">{viewDateFullStr}</td>
                                                                    <td className="px-2 py-2">
                                                                        <Select value={row.category} onValueChange={(val) => handleUpdateRow(row.id, "category", val)}>
                                                                            <SelectTrigger className="w-[160px] h-8 !ring-0 !ring-offset-0 focus:ring-0 focus:outline-none focus:border-slate-300 shadow-none">
                                                                                <SelectValue placeholder="Select" />
                                                                            </SelectTrigger>
                                                                            <SelectContent>
                                                                                <SelectItem value="dev">Development</SelectItem>
                                                                                <SelectItem value="mtg">Meeting</SelectItem>
                                                                            </SelectContent>
                                                                        </Select>
                                                                    </td>
                                                                    <td className="px-2 py-2">
                                                                        <Select value={row.projectId} onValueChange={(val) => handleUpdateRow(row.id, "projectId", val)}>
                                                                            <SelectTrigger className="w-[160px] h-8 !ring-0 !ring-offset-0 focus:ring-0 focus:outline-none focus:border-slate-300 shadow-none">
                                                                                <SelectValue placeholder="Select" />
                                                                            </SelectTrigger>
                                                                            <SelectContent>
                                                                                <SelectItem value="p1">HRMS System</SelectItem>
                                                                                <SelectItem value="p2">Website</SelectItem>
                                                                            </SelectContent>
                                                                        </Select>
                                                                    </td>
                                                                    <td className="px-2 py-2">
                                                                        <Select value={row.taskId} onValueChange={(val) => handleUpdateRow(row.id, "taskId", val)}>
                                                                            <SelectTrigger className="w-[160px] h-8 !ring-0 !ring-offset-0 focus:ring-0 focus:outline-none focus:border-slate-300 shadow-none">
                                                                                <SelectValue placeholder="Select" />
                                                                            </SelectTrigger>
                                                                            <SelectContent>
                                                                                <SelectItem value="t1">Design</SelectItem>
                                                                                <SelectItem value="t2">Backend</SelectItem>
                                                                            </SelectContent>
                                                                        </Select>
                                                                    </td>
                                                                    <td className="px-2 py-2">
                                                                        <Input
                                                                            className="h-8 min-w-[180px] outline-none border ring-0 ring-offset-0 ring-offset-transparent focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
                                                                            placeholder="Work description..."
                                                                            value={row.description}
                                                                            onChange={(e) => handleUpdateRow(row.id, "description", e.target.value)}
                                                                        />
                                                                    </td>
                                                                    <td className="px-2 py-2 text-center">
                                                                        <input
                                                                            type="checkbox"
                                                                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                                            checked={row.isOvertime}
                                                                            onChange={(e) => handleUpdateRow(row.id, "isOvertime", e.target.checked)}
                                                                        />
                                                                    </td>
                                                                    <td className="px-2 py-2">
                                                                        <Input
                                                                            type="number"
                                                                            className="outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 focus-visible:ring-0 shadow-none focus:shadow-none focus-visible:shadow-none h-8 w-20"
                                                                            placeholder="0.00"
                                                                            value={row.hours}
                                                                            onChange={(e) => handleUpdateRow(row.id, "hours", e.target.value)}
                                                                        />
                                                                    </td>
                                                                    <td className="px-2 py-2 text-center">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => handleRemoveRow(row.id)}
                                                                            className="text-slate-400 hover:text-red-600 transition-colors p-1"
                                                                        >
                                                                            <Trash2 className="w-4 h-4" />
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>

                                                <div className="mt-4 flex justify-end gap-2">
                                                    <Button variant="outline" onClick={handleAddRow}>Add Line</Button>
                                                    <Button className={currentTheme.button}>Save Timesheet</Button>
                                                </div>
                                            </>
                                        )
                                    })()}
                                </div>
                            </div>
                        )}
                    </TabsContent>

                    {/* --- TIMESHEET APPROVAL TAB --- */}
                    <TabsContent value="approvals" className="flex-1 overflow-auto m-0 data-[state=inactive]:hidden data-[state=active]:block w-full">
                        <ReusableTable
                            data={timesheets.filter(t => t.status === "Submitted")}
                            columns={approvalColumns}
                            themeColor={themeColor}
                            tableClassName="!border-0"
                        />
                    </TabsContent>
                </Tabs>
            </div >
        </div >
    )
}
