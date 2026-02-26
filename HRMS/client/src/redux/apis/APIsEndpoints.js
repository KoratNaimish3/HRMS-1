export const APIsEndPoints = {
    LOGIN: "/api/auth/employee/login",
    CHECKELOGIN: "/api/auth/employee/check-login",
    LOGOUT: "/api/auth/employee/logout",
    FORGOT_PASSWORD: "/api/auth/employee/forgot-password",
    RESET_PASSWORD: (token) => `/api/auth/employee/reset-password/${token}`
}

export const HREndPoints = {
    CHECKLOGIN: "/api/auth/HR/check-login",
    LOGIN: "/api/auth/HR/login",
    LOGOUT: "/api/auth/HR/logout",
    VERIFY_EMAIL: "/api/auth/HR/verify-email",
    CHECK_VERIFY_EMAIL: "/api/auth/HR/check-verify-email",
    RESEND_VERIFY_EMAIL: "/api/auth/HR/resend-verify-email",
    FORGOT_PASSWORD: "/api/auth/HR/forgot-password",
    RESET_PASSWORD: (token) => `/api/auth/HR/reset-password/${token}`
}

export const DashboardEndPoints = {
    GETDATA: "/api/v1/dashboard/HR-dashboard"
}

export const HREmployeesPageEndPoints = {
    GETALL: "/api/v1/employee/all",
    ADDEMPLOYEE: "/api/auth/employee/signup",
    GETONE: (EMID) => `/api/v1/employee/by-HR/${EMID}`,
    DELETE: (EMID) => `/api/v1/employee/delete-employee/${EMID}`,
    UPDATE: (EMID) => `/api/v1/employee/update-employee/${EMID}`
}

export const leavePageEndPoints = {
    ADDLEAVE: "/api/v1/leave/create-leave",
    STATUSUPDATE: "/api/v1/leave/status-update",
    GETALL: "/api/v1/leave/all",
    GETMYLEAVE: (EMID) => `/api/v1/leave/my-leave/${EMID}`,
    GETUSEDLEAVE: (EMID) => `/api/v1/leave/used-leave/${EMID}`,
    GETLEAVEHISTORY: `/api/v1/leave/leave-history`,
    BACKUP_USER: '/api/v1/leave/backup-user',
    GETCHILDUSERS: '/api/v1/leave/all-child-users',
    GETCHILDLEAVES: `/api/v1/leave/child-leave`,
    REREQUESTLEAVE: "/api/v1/leave/reRequest-leave"
}

export const HRDepartmentPageEndPoints = {
    GETALL: "/api/v1/department/all",
    CREATE: "/api/v1/department/create-department",
    UPDATE: "/api/v1/department/update-department",
    DELETE: "/api/v1/department/delete-department"
}

export const HRTimezonePageEndPoints = {
    GETALL: "/api/v1/timezone/all",
    CREATE: "/api/v1/timezone/create-timezone",

    GETONE: (timezoneID) => `/api/v1/timezone/get/${timezoneID}`,
    DELETE: (timezoneID) => `/api/v1/timezone/delete-timezone/${timezoneID}`,
    UPDATE: (timezoneID) => `/api/v1/timezone/update-timezone/${timezoneID}`
}


export const HRJobTypePageEndPoints = {
    GETALL: "/api/v1/JobType/all",
    CREATE: "/api/v1/JobType/create-JobType",

    GETONE: (jobTypeID) => `/api/v1/JobType/get/${jobTypeID}`,
    DELETE: (jobTypeID) => `/api/v1/JobType/delete-JobType/${jobTypeID}`,
    UPDATE: (jobTypeID) => `/api/v1/JobType/update-JobType/${jobTypeID}`
}

export const HRCountryPageEndPoints = {
    GETALL: "/api/v1/country/all",
    GETBYLIMIT: "/api/v1/country/get-by-limit",
    CREATE: "/api/v1/country/create-country",

    GETONE: (CountryID) => `/api/v1/country/get/${CountryID}`,
    DELETE: (CountryID) => `/api/v1/country/delete-country/${CountryID}`,
    UPDATE: (CountryID) => `/api/v1/country/update-country/${CountryID}`
}

export const HRStatePageEndPoints = {
    GETALL: "/api/v1/state/all",
    GETBYCOUNTRY: "/api/v1/state/get-by-country",
    CREATE: "/api/v1/state/create-state",

    GETONE: (stateID) => `/api/v1/state/get/${stateID}`,
    DELETE: (stateID) => `/api/v1/state/delete-state/${stateID}`,
    UPDATE: (stateID) => `/api/v1/state/update-state/${stateID}`,
};

export const HRCityPageEndPoints = {
    GETALL: "/api/v1/city/all",
    GETCITYBYSTATE: "/api/v1/city/getcity-by-state",
    CREATE: "/api/v1/city/create-city",

    GETONE: (cityID) => `/api/v1/city/get/${cityID}`,
    DELETE: (cityID) => `/api/v1/city/delete-city/${cityID}`,
    UPDATE: (cityID) => `/api/v1/city/update-city/${cityID}`,
};

export const HRPincodePageEndPoints = {
    GETALL: "/api/v1/pincode/all",
    GETPINCODEBYCITY: "/api/v1/pincode/getpinocde-by-city",

    CREATE: "/api/v1/pincode/create-pincode",

    GETONE: (pincodeId) => `/api/v1/pincode/get/${pincodeId}`,
    UPDATE: (pincodeId) => `/api/v1/pincode/update-pincode/${pincodeId}`,
    DELETE: (pincodeId) => `/api/v1/pincode/delete-pincode/${pincodeId}`,
};

export const HRLeaveTypePageEndPoints = {
    GETALL: "/api/v1/leaveType/all",
    CREATE: "/api/v1/leaveType/create-leaveType",
    GETACTIVE: "/api/v1/leaveType/active",

    GETONE: (leaveTypeID) => `/api/v1/leaveType/get/${leaveTypeID}`,
    UPDATE: (leaveTypeID) => `/api/v1/leaveType/update-leaveType/${leaveTypeID}`,
    DELETE: (leaveTypeID) => `/api/v1/leaveType/delete-leaveType/${leaveTypeID}`,
};

export const HRHolidayPageEndPoints = {
    GETALL: "/api/v1/holiday/all",
    CREATE: "/api/v1/holiday/create-holiday",

    GETCURRENTYEARHOLIDAYS: "/api/v1/holiday/currentYearHolidays",
    GETONE: (holidayID) => `/api/v1/holiday/get/${holidayID}`,
    DELETE: (holidayID) => `/api/v1/holiday/delete-holiday/${holidayID}`,
    UPDATE: (holidayID) => `/api/v1/holiday/update-holiday/${holidayID}`,
};

export const HRLocationPageEndPoints = {
    GETALL: "/api/v1/location/all",
    CREATE: "/api/v1/location/create-location",

    GETONE: (locationID) => `/api/v1/location/get/${locationID}`,
    DELETE: (locationID) => `/api/v1/location/delete-location/${locationID}`,
    UPDATE: (locationID) => `/api/v1/location/update-location/${locationID}`,
};

export const HRUserTypePageEndPoints = {
    GETALL: "/api/v1/userType/all",
    CREATE: "/api/v1/userType/create-userType",

    GETONE: (userTypeID) => `/api/v1/userType/get/${userTypeID}`,
    DELETE: (userTypeID) => `/api/v1/userType/delete-userType/${userTypeID}`,
    UPDATE: (userTypeID) => `/api/v1/userType/update-userType/${userTypeID}`,
};

export const HRidProofTypePageEndPoints = {
    GETALL: "/api/v1/idProofType/all",
    CREATE: "/api/v1/idProofType/create-idProofType",

    GETONE: (idProofTypeID) => `/api/v1/idProofType/get/${idProofTypeID}`,
    DELETE: (idProofTypeID) => `/api/v1/idProofType/delete-idProofType/${idProofTypeID}`,
    UPDATE: (idProofTypeID) => `/api/v1/idProofType/update-idProofType/${idProofTypeID}`,
};

export const EmployeesIDsEndPoints = {
    GETALL: "/api/v1/employee/all-employees-ids",
}


export const EmployeeExperienceEndPoints = {
    CREATE: "/api/v1/employee/experience/add-exp",
    GETONE: (EMPID) => `/api/v1/employee/experience/get-all/${EMPID}`,
    UPDATE: (EXPID) => `/api/v1/employee/experience/update-experience/${EXPID}`,
    DELETE: (EXPID) => `/api/v1/employee/experience/delete-experience/${EXPID}`,
}

export const HRLeaveBalanceEndPoints = {
    GETALL: "/api/v1/leave-balance/all",
    CREATE: "/api/v1/leave-balance/add",
    UPDATE: (leaveBalanceID) => `/api/v1/leave-balance/update/${leaveBalanceID}`,
    DELETE: (leaveBalanceID) => `/api/v1/leave-balance/delete/${leaveBalanceID}`,
};


export const ProjectMasterEndPoints = {
    GETALL: "/api/v1/project-master/all",
    CREATE: "/api/v1/project-master/add",
    UPDATE: (projectMasterID) => `/api/v1/project-master/update/${projectMasterID}`,
    DELETE: (projectMasterID) => `/api/v1/project-master/delete/${projectMasterID}`,
};


export const ProjectResourceEndPoints = {
    GETALL: "/api/v1/project-resource/all",
    CREATE: "/api/v1/project-resource/add",
    UPDATE: (projectResourceID) => `/api/v1/project-resource/update/${projectResourceID}`,
    DELETE: (projectResourceID) => `/api/v1/project-resource/delete/${projectResourceID}`,

};



export const EmployeePermissionEndPoints = {
    GETALL: `/api/v1/employee/permission/list`,

    GIVE_PERMISSION: (EMPID) => `/api/v1/employee/permission/give-permission/${EMPID}`,

    GET_PERMISSION: (EMPID) => `/api/v1/employee/permission/get-permission/${EMPID}`,
} 