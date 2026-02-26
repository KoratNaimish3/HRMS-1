import { createSlice } from "@reduxjs/toolkit";
import { HandleDeleteHRLeaveBalance, HandleGetHRLeaveBalance, HandlePatchHRLeaveBalance, HandlePostHRLeaveBalance } from "../Thunks/HRLeaveBalanceThunk";
import { HRLeaveBalanceAsyncReducer } from "../AsyncReducers/asyncreducer";


const HRLeaveBalanceSlice = createSlice({
    name: "HRLeaveBalance",
    initialState: {
        data: null,
        pagination: {
            totalRecords: 0,
            totalPages: 1,
            currentPage: 1,
            limit: 10,
        },
        isLoading: false,
        fetchData: false,
        success: {
            status: false,
            message: null,
            content: null,
        },
        error: {
            status: false,
            message: null,
            content: null,
        },
    },

    reducers: {
        clearToast: (state) => {
            state.success = { status: false, message: null, content: null };
            state.error = { status: false, message: null, content: null };
        }
    },
    extraReducers: (builder) => {
        HRLeaveBalanceAsyncReducer(builder, HandleGetHRLeaveBalance);
        HRLeaveBalanceAsyncReducer(builder, HandlePostHRLeaveBalance);
        HRLeaveBalanceAsyncReducer(builder, HandlePatchHRLeaveBalance);
        HRLeaveBalanceAsyncReducer(builder, HandleDeleteHRLeaveBalance);
    },
});

export default HRLeaveBalanceSlice.reducer;
export const { clearToast } = HRLeaveBalanceSlice.actions;

