export const AsyncReducer = (builder, thunk) => {
    builder
        .addCase(thunk.pending, (state) => {
            state.isLoading = true;
            state.error.content = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.error.status = false;
            state.data = action.payload;
            if (action.payload.resetpassword) {
                state.isAuthenticated = false;
                state.isResetPasswords = action.payload.success
            }
            else if (action.payload.logout) {
                state.isAuthenticated = false;
                state.data = action.payload;
            }
            else {
                state.isAuthenticated = action.payload.success;
            }
        })
        .addCase(thunk.rejected, (state, action) => {
            if (action.payload.gologin) {
                state.isLoading = false;
                state.error.status = false;
                state.error.message = action.payload.message
                state.error.content = action.payload
            }
            else {
                state.isLoading = false;
                state.error.status = true;
                state.error.message = action.payload.message
                state.error.content = action.payload
            }
        });
};

export const HRAsyncReducer = (builder, thunk) => {
    builder
        .addCase(thunk.pending, (state) => {
            state.isLoading = true;
            state.error.content = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
            if ((action.payload.type == "checkHR") || (action.payload.type == "HRLogin") || (action.payload.type == "HRforgotpassword")) {
                state.isSignUp = true
                state.isLoading = false;
                state.isAuthenticated = true
                state.isAuthourized = true
                state.isVerified = true
                state.error.status = false;
                state.data = action.payload;
            }
            if (action.payload.type == "HRverifyemail") {
                state.isSignUp = true
                state.isLoading = false;
                state.isAuthenticated = true
                state.isAuthourized = true
                state.isVerifiedEmailAvailable = false
                state.isVerified = true
                state.error.status = false;
                state.data = action.payload;
            }
            if (action.payload.type == "HRcodeavailable") {
                state.isSignUp = true
                state.isLoading = false;
                state.isAuthenticated = true
                if (action.payload.alreadyverified) {
                    state.isVerified = true
                }
                else {
                    state.isVerified = false
                }
                state.isVerifiedEmailAvailable = true
                state.error.status = false;
                state.data = action.payload;
            }
            if (action.payload.resetpassword) {
                state.isSignUp = true
                state.isLoading = false;
                state.isAuthenticated = false;
                state.isResetPassword = true
                state.error.status = false;
                state.data = action.payload;
            }
            if (action.payload.type == "HRResendVerifyEmail") {
                state.isSignUp = true
                state.isLoading = false;
                state.isAuthenticated = true
                state.isVerifiedEmailAvailable = true
                state.error.status = false;
                state.data = action.payload;
            }
            if (action.payload.logout) {
                state.isLoading = false;
                state.isAuthenticated = false;
                state.isAuthourized = false;
                state.isSignUp = false;
                state.isVerified = false;
                state.isVerifiedEmailAvailable = false;
                state.data = action.payload;
                state.error.status = false;
            }
        })
        .addCase(thunk.rejected, (state, action) => {
            if (action.payload.type == "HRcodeavailable") {
                // state.isSignUp = true
                state.isLoading = false;
                // state.isAuthenticated = true
                state.isVerified = false
                state.isVerifiedEmailAvailable = false
                state.error.status = false;
                state.error.content = action.payload
            }
            if (action.payload.gologin) {
                state.isSignUp = false
                state.isLoading = false;
                state.isAuthenticated = false
                state.error.status = false;
                state.error.message = action.payload.message
                state.error.content = action.payload
            }
            else {
                state.isLoading = false;
                state.error.status = true;
                state.error.message = action.payload.message
                state.error.content = action.payload
            }
        });
}


export const HRDashboardAsyncReducer = (builder, thunk) => {
    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    })
    builder.addCase(thunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error.status = false;
        state.data = action.payload.data;
        state.success = action.payload.success
    })
    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message
        state.error.content = action.payload;
    })
}

export const HREmployeesPageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    })
    builder.addCase(thunk.fulfilled, (state, action) => {
        if (action.payload.type === "AllEmployees") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.data = action.payload.data;
            state.success.status = false
            state.success.message = null
            state.success.content = null
            state.fetchData = false
        }
        else if (action.payload.type === "EmployeeCreate" || action.payload.type === "EmployeeDelete" || action.payload.type === "EmployeeUpdate") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            // state.data = action.payload.data;
            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.fetchData = true
        }
        else if (action.payload.type === "GetEmployee") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.employeeData = action.payload.data
        }
    })
    builder.addCase(thunk.rejected, (state, action) => {
        console.log(action)
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message
        state.success = action.payload.success;
        state.error.content = action.payload;
    })
}


//leave 
export const LeaveAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    })
    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetAllLeave") {

            state.isLoading = false;
            state.data = action.payload.data;
            state.fetchData = false;

            state.error = { status: false, message: null, content: null };
            state.success = { status: false, message: null, content: null };
        }
        else if (action.payload.type === "LeaveCreate" || action.payload.type === "EmployeeDelete" || action.payload.type === "EmployeeUpdate" || action.payload.type === "StatusUpdate") {

            state.isLoading = false;
            state.fetchData = true;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.error = { status: false, message: null, content: null };
        }

        else if (action.payload.type === "backupUser") {
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.backupUser = action.payload.data;
        }

        else if (action.payload.type === "GetEmployee") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.data = action.payload.data;
            state.success = action.payload.success
        }
    })
    builder.addCase(thunk.rejected, (state, action) => {
        console.log(action)
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message
        state.success = action.payload.success;
        state.error.content = action.payload;
    })
}

export const HRDepartmentPageAsyncReducer = (builder, thunk) => {
    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    })
    builder.addCase(thunk.fulfilled, (state, action) => {
        if (action.payload.type === "AllDepartments") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.data = action.payload.data;
            state.fetchData = false
            state.success.status = false
            state.success.message = null
            state.success.content = null
        }
        else if (action.payload.type === "CreateDepartment" ||
            action.payload.type === "DepartmentDelete" ||
            action.payload.type === "DepartmentEMUpdate" ||
            action.payload.type === "RemoveEmployeeDE") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.fetchData = true
        }
        else if (action.payload.type === "GetDepartment") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.departmentData = action.payload.data
        }
    })
    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message
        state.success = action.payload.success;
        state.error.content = action.payload;
    })
}

//country
export const HRCountryPageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    })
    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetCountries") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.data = action.payload.data;
            state.fetchData = false
            state.success.status = false
            state.success.message = null
            state.success.content = null
        }
        if (action.payload.type === "GetCountryByLimit") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.countryByLimit = action.payload.countryByLimit;
            state.pagination = action.payload.pagination;
            state.fetchData = false
            state.success.status = false
            state.success.message = null
            state.success.content = null
        }
        else if (action.payload.type === "CreateCountry" ||
            action.payload.type === "DeleteCountry" ||
            action.payload.type === "UpdateCountry") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.fetchData = true
        }
        else if (action.payload.type === "GetCountry") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.departmentData = action.payload.data
        }
    })
    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message
        state.success = action.payload.success;
        state.error.content = action.payload;
    })
}

//Timezone

export const HRTimezonePageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    })
    builder.addCase(thunk.fulfilled, (state, action) => {
        if (action.payload.type === "GetTimezones") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.data = action.payload.data;
            state.pagination = action.payload.pagination
            state.fetchData = false
            state.success.status = false
            state.success.message = null
            state.success.content = null
        }
        else if (action.payload.type === "CreateTimezone" ||
            action.payload.type === "DeleteTimezone" ||
            action.payload.type === "UpdateTimezone") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.fetchData = true
        }
        else if (action.payload.type === "GetTimezone") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null
            state.error.content = null;
            state.departmentData = action.payload.data
        }
    })
    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message
        state.success = action.payload.success;
        state.error.content = action.payload;
    })
}

//jobtype
export const HRJobTypePageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetJobTypes") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.data = action.payload.data;
            state.pagination = action.payload.pagination;
            state.fetchData = false;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }

        else if (
            action.payload.type === "CreateJobType" ||
            action.payload.type === "DeleteJobType" ||
            action.payload.type === "UpdateJobType"
        ) {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;

            state.fetchData = true;
        }

        else if (action.payload.type === "GetJobType") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.departmentData = action.payload.data;
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message;
        state.error.content = action.payload;
        state.success = action.payload.success;
    });
};

//id proof type

export const HRIdProofTypePageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetIdProofTypes") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.data = action.payload.data;
            state.pagination = action.payload.pagination;
            state.fetchData = false;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }

        else if (
            action.payload.type === "CreateIdProofType" ||
            action.payload.type === "DeleteIdProofType" ||
            action.payload.type === "UpdateIdProofType"
        ) {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;

            state.fetchData = true;
        }

        else if (action.payload.type === "GetIdProofType") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.departmentData = action.payload.data;
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message;
        state.error.content = action.payload;
        state.success = action.payload.success;
    });
};

//state
export const HRStatePageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetStates") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.data = action.payload.data;
            state.pagination = action.payload.pagination;

            state.fetchData = false;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }

        else if (action.payload.type === "GetStatesByCountry") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.fetchData = false;

            const requestType = action.meta.arg?.param?.type;

            if (requestType === "current") {
                state.currentStateByCountry = action.payload.stateByCountry;
            }
            else if (requestType === "permanent") {
                state.permnentStateByCountry = action.payload.stateByCountry;
            }
            else {
                // fallback (optional)
                state.stateByCountry = action.payload.stateByCountry;
            }

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }

        else if (
            action.payload.type === "CreateState" ||
            action.payload.type === "DeleteState" ||
            action.payload.type === "UpdateState"
        ) {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;

            state.fetchData = true;
        }

        else if (action.payload.type === "GetState") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.departmentData = action.payload.data;
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message;
        state.error.content = action.payload;
        state.success = action.payload.success;
    });
};


//city
export const HRCityPageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetCities") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.data = action.payload.data;
            state.pagination = action.payload.pagination;

            state.fetchData = false;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }
        else if (action.payload.type === "GetCityBystate") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.fetchData = false;

            state.cityBystate = action.payload.cityBystate;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }

        else if (
            action.payload.type === "CreateCity" ||
            action.payload.type === "DeleteCity" ||
            action.payload.type === "UpdateCity"
        ) {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.success.status = action.payload.success;

            state.fetchData = true;
        }

        else if (action.payload.type === "GetCity") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.departmentData = action.payload.data;
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message;
        state.error.content = action.payload;
        state.success = action.payload.success;
    });
};

export const HRLocationPageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetLocations") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.data = action.payload.data;
            state.pagination = action.payload.pagination;

            state.fetchData = false;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }


        else if (
            action.payload.type === "CreateLocation" ||
            action.payload.type === "DeleteLocation" ||
            action.payload.type === "UpdateLocation"
        ) {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.success.status = action.payload.success;

            state.fetchData = true;
        }

        else if (action.payload.type === "GetLocation") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.departmentData = action.payload.data;
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message;
        state.error.content = action.payload;
        state.success = action.payload.success;
    });
};



//userType
export const HRUserTypePageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetUserTypes") {
            state.isLoading = false;

            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.data = action.payload.data;
            state.pagination = action.payload.pagination;
            state.fetchData = false;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }

        else if (
            action.payload.type === "CreateUserType" ||
            action.payload.type === "DeleteUserType" ||
            action.payload.type === "UpdateUserType"
        ) {
            state.isLoading = false;

            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;

            state.fetchData = true;
        }

        else if (action.payload.type === "GetUserType") {
            state.isLoading = false;

            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.singleData = action.payload.data;
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;

        state.error.status = true;
        state.error.message = action.payload?.message;
        state.error.content = action.payload;

        state.success.status = false;
        state.success.message = null;
        state.success.content = null;
    });
};


//leaveType
export const HRLeaveTypePageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetLeaveTypes") {
            state.isLoading = false;
            state.data = action.payload.data;
            state.pagination = action.payload.pagination;
            state.fetchData = false;

            state.error = { status: false, message: null, content: null };
            state.success = { status: false, message: null, content: null };
        }

        else if (
            action.payload.type === "CreateLeaveType" ||
            action.payload.type === "UpdateLeaveType" ||
            action.payload.type === "DeleteLeaveType"
        ) {
            state.isLoading = false;
            state.fetchData = true;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.error = { status: false, message: null, content: null };
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload?.message;
        state.error.content = action.payload;
    });
};


export const HRLeaveBalanceAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetLeaveBalance") {
            state.isLoading = false;
            state.data = action.payload.data;
            state.pagination = action.payload.pagination;
            state.fetchData = false;

            state.error = { status: false, message: null, content: null };
            state.success = { status: false, message: null, content: null };
        }

        else if (
            action.payload.type === "CreateLeaveBalance" ||
            action.payload.type === "UpdateLeaveBalance" ||
            action.payload.type === "DeleteLeaveBalance"
        ) {
            state.isLoading = false;
            state.fetchData = true;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.error = { status: false, message: null, content: null };
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload?.message;
        state.error.content = action.payload;
    });
};


export const ProjectMasterPageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetProject") {
            state.isLoading = false;
            state.data = action.payload.data;
            state.pagination = action.payload.pagination;
            state.fetchData = false;

            state.error = { status: false, message: null, content: null };
            state.success = { status: false, message: null, content: null };
        }

        else if (
            action.payload.type === "AddProject" ||
            action.payload.type === "UpdateProject" ||
            action.payload.type === "DeleteProject"
        ) {
            state.isLoading = false;
            state.fetchData = true;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.error = { status: false, message: null, content: null };
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload?.message;
        state.error.content = action.payload;
    });
};

export const ProjectResourcePageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetProjectResource") {
            state.isLoading = false;
            state.data = action.payload.data;
            state.fetchData = false;

            state.error = { status: false, message: null, content: null };
            state.success = { status: false, message: null, content: null };
        }

        else if (
            action.payload.type === "AddProjectResource" ||
            action.payload.type === "UpdateProjectResource" ||
            action.payload.type === "DeleteProjectResource"
        ) {
            state.isLoading = false;
            state.fetchData = true;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;
            state.error = { status: false, message: null, content: null };
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload?.message;
        state.error.content = action.payload;
    });
};


//pincode
export const HRPincodePageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetPincodes") {
            state.isLoading = false;
            state.data = action.payload.data;
            state.pagination = action.payload.pagination;
            state.fetchData = false;

            state.error = { status: false, message: null, content: null };
            state.success = { status: false, message: null, content: null };
        }

        else if (action.payload.type === "GetPincodeByCity") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.fetchData = false;

            state.PincodeByCity = action.payload.PincodeByCity;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }

        else if (
            action.payload.type === "CreatePincode" ||
            action.payload.type === "UpdatePincode" ||
            action.payload.type === "DeletePincode"
        ) {
            state.isLoading = false;
            state.fetchData = true;

            state.success.message = action.payload.message;
            state.success.status = action.payload.success;
            state.success.content = action.payload;
            state.error = { status: false, message: null, content: null };
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload?.message;
        state.error.content = action.payload;
    });
};

//holiday
export const HRHolidayPageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "GetHolidays") {
            state.isLoading = false;
            state.data = action.payload.data;
            state.pagination = action.payload.pagination;
            state.fetchData = false;

            state.error = { status: false, message: null, content: null };
            state.success = { status: false, message: null, content: null };
        }

        else if (
            action.payload.type === "CreateHoliday" ||
            action.payload.type === "UpdateHoliday" ||
            action.payload.type === "DeleteHoliday"
        ) {
            state.isLoading = false;
            state.fetchData = true;

            state.success.status = true;
            state.success.message = action.payload.message;
            state.success.content = action.payload;

            state.error = { status: false, message: null, content: null };
        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message;
        state.error.content = action.payload;
    });
};


export const EmployeesIDsAsyncReducer = (builder, thunk) => {
    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    })
    builder.addCase(thunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error.message = null;
        state.error.content = null
        state.error.status = false;
        state.data = action.payload.data;
    })
    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message
        state.error.content = action.payload
    })
}




export const HREmpExpPageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "getexperience") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.data = action.payload.data;

            state.fetchData = false;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }


        else if (
            action.payload.type === "addexperience" ||
            action.payload.type === "deleteExprience" ||
            action.payload.type === "UpdateExprience"
        ) {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;

            state.fetchData = true;
        }

        else if (action.payload.type === "GetState") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message;
        state.error.content = action.payload;
        state.success = action.payload.success;
    });
};



export const HREmpPermissionPageAsyncReducer = (builder, thunk) => {

    builder.addCase(thunk.pending, (state) => {
        state.isLoading = true;
        state.error.content = null;
    });

    builder.addCase(thunk.fulfilled, (state, action) => {

        if (action.payload.type === "getPermissions") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.data = action.payload.data;

            state.fetchData = false;

            state.success.status = false;
            state.success.message = null;
            state.success.content = null;
        }


        else if (
            action.payload.type === "GetEmpPermission"
        ) {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

            state.EmpPermission = action.payload.EmpPermission;

            state.success.status = action.payload.success;
            state.success.message = action.payload.message;
            state.success.content = action.payload;

            state.fetchData = true;
        }

        else if (action.payload.type === "GetState") {
            state.isLoading = false;
            state.error.status = false;
            state.error.message = null;
            state.error.content = null;

        }
    });

    builder.addCase(thunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error.status = true;
        state.error.message = action.payload.message;
        state.error.content = action.payload;
        state.success = action.payload.success;
    });
};