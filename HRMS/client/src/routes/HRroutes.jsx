import { HRLogin } from "../pages/HumanResources/HRlogin"
import { HRDashbaord } from "../pages/HumanResources/HRdashbaord"
import { VerifyEmailPage } from "../pages/HumanResources/verifyemailpage.jsx"
// import { ResetEmailConfirm } from "../pages/Employees/resetemailconfirm.jsx"
// import { ResetEmailVerification } from "../pages/HumanResources/resendemailverificaiton.jsx"
import { HRForgotPasswordPage } from "../pages/HumanResources/forgotpassword.jsx"
import { ResetMailConfirmPage } from "../pages/HumanResources/resetmailconfirm.jsx"
import { ResetHRPasswordPage } from "../pages/HumanResources/resetpassword.jsx"
import { ResetHRVerifyEmailPage } from "../pages/HumanResources/resetemail.jsx"
import { HRDashboardPage } from "../pages/HumanResources/Dashboard Childs/dashboardpage.jsx"
import { HRProtectedRoutes } from "./HRprotectedroutes.jsx"
import { HREmployeesPage } from "../pages/HumanResources/Dashboard Childs/employeespage.jsx"
import { HRDepartmentPage } from "../pages/HumanResources/Dashboard Childs/departmentpage.jsx"
import { HRAttendancePage } from "../pages/HumanResources/Dashboard Childs/attendancepage.jsx"
import { HRLeavePage } from "../pages/HumanResources/Dashboard Childs/leavepage.jsx"
import { Countrypage } from "../pages/HumanResources/Dashboard Childs/Countrypage.jsx"
import { TimezonePage } from "../pages/HumanResources/Dashboard Childs/TimezonePage.jsx"
import { JobTypePage } from "../pages/HumanResources/Dashboard Childs/JobTypePage.jsx"
import { StatePage } from "../pages/HumanResources/Dashboard Childs/StatePage.jsx"
import { CityPage } from "../pages/HumanResources/Dashboard Childs/CityPage.jsx"
import { LeaveType } from "../pages/HumanResources/Dashboard Childs/LeaveType.jsx"
import { PincodePage } from "../pages/HumanResources/Dashboard Childs/PincodePage.jsx"
import { HolidayPage } from "../pages/HumanResources/Dashboard Childs/HolidayPage.jsx"
import { UserTypePage } from "../pages/HumanResources/Dashboard Childs/UserTypePage.jsx"
import { LocationPage } from "../pages/HumanResources/Dashboard Childs/Location.jsx"
import { IdProofTypePage } from "../pages/HumanResources/Dashboard Childs/IdProofType.jsx"
import { ShiftPage } from "../pages/HumanResources/Dashboard Childs/ShiftPage.jsx"
import { ProjectsTimesheets } from "../pages/HumanResources/Dashboard Childs/ProjectsTimesheets.jsx"
import PermissionPage from "../pages/HumanResources/Dashboard Childs/PermissionPage.jsx"
import { LeaveBalancePage } from "../pages/HumanResources/Dashboard Childs/LeaveBalance.jsx"
import { PoliciesPage } from "../pages/HumanResources/Dashboard Childs/PoliciesPage.jsx"
import { HRExpensesPage } from "../pages/HumanResources/Dashboard Childs/ExpensesPage.jsx"
import { HRPayrollPage } from "../pages/HumanResources/Dashboard Childs/PayrollPage.jsx"


export const HRRoutes = [
    {
        path: "/auth/HR/login",
        element: <HRLogin />
    },
    {
        path: "/HR",
        element: <HRProtectedRoutes><HRDashbaord /></HRProtectedRoutes>,
        children: [
            {
                path: "dashboard",
                element: <HRDashboardPage />
            },
            {
                path: "employees",
                element: <HREmployeesPage />
            },
            {
                path: "departments",
                element: <HRDepartmentPage />
            },
            {
                path: "leaves",
                element: <HRLeavePage />
            },
            {
                path: "leave-holidays",
                element: <HRLeavePage />
            },
            {
                path: "attendance",
                element: <HRAttendancePage />
            },
            {
                path: "master/location",
                element: <LocationPage />
            },
            {
                path: "master/department",
                element: <HRDepartmentPage />
            },
            {
                path: "master/country",
                element: <Countrypage />
            },
            {
                path: "master/timezone",
                element: <TimezonePage />
            },
            {
                path: "master/jobtype",
                element: <JobTypePage />
            },
            {
                path: "master/state",
                element: <StatePage />
            },
            {
                path: "master/city",
                element: <CityPage />
            },
            {
                path: "master/leavetype",
                element: <LeaveType />
            },
            {
                path: "master/pincode",
                element: <PincodePage />
            },
            {
                path: "master/holiday",
                element: <HolidayPage />
            },

            {
                path: "master/usertype",
                element: <UserTypePage />
            },
            {
                path: "master/idprooftype",
                element: <IdProofTypePage />
            },
            {
                path: "master/shift",
                element: <ShiftPage />
            },
            {
                path: "master/leavebalance",
                element: <LeaveBalancePage />
            },
            {
                path: "projects-timesheets",
                element: <ProjectsTimesheets />
            },
            {
                path: "permission/:id",
                element: <PermissionPage />
            },
            {
                path: "policies",
                element: <PoliciesPage />
            },
            {
                path: "expenses",
                element: <HRExpensesPage />
            },
            {
                path: "payroll",
                element: <HRPayrollPage />
            },

        ]
    },
    {
        path: "/auth/HR/verify-email",
        element: <VerifyEmailPage />
    },
    {
        path: "/auth/HR/reset-email-validation",
        element: <ResetHRVerifyEmailPage />
    },
    {
        path: "/auth/HR/forgot-password",
        element: <HRForgotPasswordPage />
    },
    {
        path: "/auth/HR/reset-email-confirmation",
        element: <ResetMailConfirmPage />
    },
    {
        path: "/auth/HR/resetpassword/:token",
        element: <ResetHRPasswordPage />
    },
]