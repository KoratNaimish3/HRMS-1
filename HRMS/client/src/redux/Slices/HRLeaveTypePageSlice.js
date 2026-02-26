import { createSlice } from "@reduxjs/toolkit";
import {
    HandleGetHRLeaveType,
    HandlePostHRLeaveType,
    HandlePatchHRLeaveType,
    HandleDeleteHRLeaveType
} from "../Thunks/HRLeaveTypePageThunk";
import { HRLeaveTypePageAsyncReducer } from "../AsyncReducers/asyncreducer";

const HRLeaveTypePageSlice = createSlice({
    name: "HRLeaveTypePage",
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
        HRLeaveTypePageAsyncReducer(builder, HandleGetHRLeaveType);
        HRLeaveTypePageAsyncReducer(builder, HandlePostHRLeaveType);
        HRLeaveTypePageAsyncReducer(builder, HandlePatchHRLeaveType);
        HRLeaveTypePageAsyncReducer(builder, HandleDeleteHRLeaveType);
    },
});

export default HRLeaveTypePageSlice.reducer;
export const { clearToast } = HRLeaveTypePageSlice.actions;

