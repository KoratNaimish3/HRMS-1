import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv'
import EmployeeAuthRouter from './routes/EmployeeAuth.route.js'
import HRAuthrouter from './routes/HRAuth.route.js'
import DashboardRouter from './routes/Dashbaord.route.js'
import EmployeeRouter from './routes/Employee.route.js'
import HRRouter from './routes/HR.route.js'
import DepartmentRouter from './routes/Department.route.js'
import CountryRouter from './routes/Country.router.js'
import TimezoneRouter from './routes/Timezone.route.js'
import JobTypeRouter from './routes/JobType.router.js'
import StateRouter from './routes/State.route.js'
import CityRouter from './routes/City.route.js'
import LeaveTypeRouter from './routes/LeaveType.route.js'
import PincodeRouter from './routes/Pincode.route.js'
import idProofType from './routes/IdProofType.router.js'
import HolidayRouter from './routes/Holiday.route.js'
import UserTypeRouter from './routes/UserType.route.js'
import LocationRouter from './routes/Location.route.js'
import EMPExperience from './routes/EMPExperience.route.js'
import PermissioRouter from './routes/PermissionComponent.route.js'
import SalaryRouter from './routes/Salary.route.js'
import NoticeRouter from "./routes/Notice.route.js"
import LeaveRouter from './routes/Leave.route.js'
import AttendanceRouter from './routes/Attendance.route.js'
import RecruitmentRouter from './routes/Recuritment.route.js'
import ApplicantRouter from './routes/Applicant.route.js'
import InterviewInsightRouter from './routes/InterviewInsights.route.js'
import GenerateRequestRouter from './routes/GenerateRequest.route.js'
import CorporateCalendarRouter from './routes/CorporateCalendar.route.js'
import LeaveBalance from './routes/LeaveBalance.route.js'
import ProjectMaster from './routes/ProjectMaster.route.js'
import ProjectResource from './routes/ProjectResource.route.js'
import BalanceRouter from './routes/Balance.route.js'
import { ConnectDB } from './config/connectDB.js';
import cookieParser from 'cookie-parser';
import cors from "cors"
import path from "path";



dotenv.config()
const app = express();
app.use(bodyParser.json())
app.use(cookieParser())


app.use(
  "/upload",
  express.static(path.join(process.cwd(), "upload"))
);


app.use(cors({
  origin: process.env.CLIENT_URL, // Adjust this to match your front-end origin exactly
  credentials: true, // This is optional and depends on whether you’re using cookies
}));
// app.options('*', cors())


app.get("/download/leave/:filename", (req, res) => {
  const filePath = path.join(
    process.cwd(),
    "upload/Leaves",
    req.params.filename
  );

  res.download(filePath); // 🔥 THIS forces download
});


app.use("/api/auth/employee", EmployeeAuthRouter)

app.use("/api/auth/HR", HRAuthrouter)

app.use("/api/v1/dashboard", DashboardRouter)

app.use("/api/v1/employee", EmployeeRouter)

app.use("/api/v1/HR", HRRouter)

app.use("/api/v1/department", DepartmentRouter)

// -------
app.use("/api/v1/country", CountryRouter)

app.use("/api/v1/timezone", TimezoneRouter)

app.use("/api/v1/jobType", JobTypeRouter)

app.use("/api/v1/state", StateRouter)

app.use("/api/v1/city", CityRouter)

app.use("/api/v1/leaveType", LeaveTypeRouter)

app.use("/api/v1/pincode", PincodeRouter)

app.use("/api/v1/holiday", HolidayRouter)

app.use("/api/v1/userType", UserTypeRouter)

app.use("/api/v1/location", LocationRouter)

app.use("/api/v1/idProofType", idProofType)

app.use("/api/v1/employee/experience", EMPExperience)

app.use("/api/v1/employee/permission", PermissioRouter)

app.use("/api/v1/leave-balance", LeaveBalance)


app.use("/api/v1/project-master", ProjectMaster)

app.use("/api/v1/project-resource", ProjectResource)



// -------
app.use("/api/v1/salary", SalaryRouter)

app.use("/api/v1/notice", NoticeRouter)

app.use("/api/v1/leave", LeaveRouter)

app.use("/api/v1/attendance", AttendanceRouter)

app.use("/api/v1/recruitment", RecruitmentRouter)

app.use("/api/v1/applicant", ApplicantRouter)

app.use("/api/v1/interview-insights", InterviewInsightRouter)

app.use("/api/v1/generate-request", GenerateRequestRouter)

app.use("/api/v1/corporate-calendar", CorporateCalendarRouter)

app.use("/api/v1/balance", BalanceRouter)

app.listen(process.env.PORT, async () => {
  await ConnectDB()
  console.log(`Server running on http://localhost:${process.env.PORT}`)
})