import { createSlice } from "@reduxjs/toolkit";
import { HRAsyncReducer } from "../AsyncReducers/asyncreducer.js";
import { HandlePostHumanResources, HandleGetHumanResources } from "../Thunks/HRThunk.js";

const HRSlice = createSlice({
    name: "HumanResources",
    initialState: {
        data: null,
        isLoading: false,
        isAuthenticated: false,
        isSignUp: false,
        isAuthourized: false,
        isVerified: false,
        isVerifiedEmailAvailable : false,
        isResetPassword: false,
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
            state.isSignUp = false;
            state.isVerified = false;
            state.isVerifiedEmailAvailable = false;
            state.data = null;
            state.error = {
                status: false,
                message: null,
                content: null
            };
        }
    },
    extraReducers: (builder) => {
        HRAsyncReducer(builder, HandlePostHumanResources)
        HRAsyncReducer(builder, HandleGetHumanResources)
    }
})

export const { clearLogoutState, logout } = HRSlice.actions

export default HRSlice.reducer