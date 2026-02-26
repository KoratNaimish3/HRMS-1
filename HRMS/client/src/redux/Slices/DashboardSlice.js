import { createSlice } from "@reduxjs/toolkit";
import { HRDashboardAsyncReducer } from "../AsyncReducers/asyncreducer";
import { HandleGetDashboard } from "../Thunks/DashboardThunk";

const HRDashboardSlice = createSlice({
    name: "HRDashboard",
    initialState: {
        data: null,
        isLoading: false,
        success : false,
        error: {
            status: false,
            message: null,
            content: null,
        }
    },
    reducers: {
        clearDashboardData: (state) => {
            state.data = null;
            state.isLoading = false;
            state.success = false;
            state.error = {
                status: false,
                message: null,
                content: null,
            };
        }
    },
    extraReducers: (builder) => {
        HRDashboardAsyncReducer(builder, HandleGetDashboard);
    },
})

export const { clearDashboardData } = HRDashboardSlice.actions

export default HRDashboardSlice.reducer