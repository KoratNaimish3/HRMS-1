import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AsyncReducer } from "../AsyncReducers/asyncreducer"
import { HandlePostEmployees, HandleGetEmployees } from "../Thunks/EmployeeThunk"

const EmployeeSlice = createSlice({
    name: 'employees',
    initialState: {
        data: null,
        isLoading: false,
        isAuthenticated: false,
        isAuthourized: false,
        isResetPasswords: false,
        error: {
            status: false,
            message: null,
            content: null
        }
    },
    reducers: {
        clearLogoutState: (state) => {
            state.data = null;
        },
        logout: (state) => {
            state.isLoading = false;
            state.isAuthenticated = false;
            state.isAuthourized = false;
            state.isResetPasswords = false;
            state.data = null;
            state.error = {
                status: false,
                message: null,
                content: null
            };
        }
    },
    extraReducers: (builder) => {
        AsyncReducer(builder, HandlePostEmployees);
        AsyncReducer(builder, HandleGetEmployees)
    }
})

export const { clearLogoutState, logout } = EmployeeSlice.actions

export default EmployeeSlice.reducer