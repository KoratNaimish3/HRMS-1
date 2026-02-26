import { configureStore } from '@reduxjs/toolkit'
import EmployeeReducer from "../Slices/EmployeeSlice.js"
import HRReducer from '../Slices/HRSlice.js'
import DashbaordReducer from "../Slices/DashboardSlice.js"
import HREmployeesPageReducer from '../Slices/HREmployeesPageSlice.js'
import HRDepartmentPageReducer from '../Slices/HRDepartmentPageSlice.js'
import HRCountryPageReducer from '../Slices/HRCountryPageSlice.js'
import HRTimezonePageReducer from '../Slices/HRTimezonePageSlice.js'
import HRJobTypePageReducer from '../Slices/HRJobTypePageSlice.js'
import HRIdProofTypePageReducer from '../Slices/HRIdProofTypePageSlice.js'
import HRStatePageReducer from '../Slices/HRStatePageSlice.js'
import HRCityPageReducer from '../Slices/HRCityPageSlice.js'
import HRLeaveTypePageReducer from '../Slices/HRLeaveTypePageSlice.js'
import HRPincodePageReducer from '../Slices/HRPincodePageSlice.js'
import HRHolidayPageReducer from '../Slices/HRHolidayPageSlice.js'
import HRUserTypePageReducer from '../Slices/HRUserTypeSlice.js'
import HRLocationPageReducer from '../Slices/HRLocationPageSlice.js'
import EMployeesIDReducer from '../Slices/EmployeesIDsSlice.js'
import EmployeeExperiencereducer from '../Slices/EmployeeExperienceSlice.js'
import LeaveReducer from '../Slices/LeaveSlice.js'
import EmpPermisiionReduceer from '../Slices/EmployeePermissionSlice.js'
import HRLeaveBalanceReduceer from '../Slices/HRLeaveBalanceSlice.js'
import ProjectMasterReduceer from '../Slices/ProjectMaster.slice.js'
import ProjectResourceReduceer from '../Slices/ProjectResourceSlice.js'


export const store = configureStore({
    reducer: {
        employeereducer: EmployeeReducer,
        HRReducer: HRReducer,
        dashboardreducer: DashbaordReducer,
        HREmployeesPageReducer: HREmployeesPageReducer,
        HRDepartmentPageReducer: HRDepartmentPageReducer,
        HRTimezonePageReducer: HRTimezonePageReducer,
        HRCountryPageReducer: HRCountryPageReducer,
        HRJobTypePageReducer: HRJobTypePageReducer,
        HRIdProofTypePageReducer: HRIdProofTypePageReducer,
        HRStatePageReducer: HRStatePageReducer,
        HRCityPageReducer: HRCityPageReducer,
        HRLeaveTypePageReducer: HRLeaveTypePageReducer,
        HRPincodePageReducer: HRPincodePageReducer,
        HRHolidayPageReducer: HRHolidayPageReducer,
        HRLocationPageReducer: HRLocationPageReducer,
        HRUserTypePageReducer: HRUserTypePageReducer,
        EmployeeExperiencereducer: EmployeeExperiencereducer,
        EMployeesIDReducer: EMployeesIDReducer,
        LeaveReducer: LeaveReducer,
        EmpPermisiionReduceer: EmpPermisiionReduceer,
        HRLeaveBalanceReduceer: HRLeaveBalanceReduceer,
        ProjectMasterReduceer: ProjectMasterReduceer,
        ProjectResourceReduceer: ProjectResourceReduceer
    }
})