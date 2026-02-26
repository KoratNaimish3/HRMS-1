// src/Redux/Slices/leaveSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { LeaveAsyncReducer } from "../AsyncReducers/asyncreducer.js";
import { HandlePostLeave, HandleGetLeaves, HandleGetBackupUsers, HandlePostLeaveStatusUpdate } from "../Thunks/LeaveThunk.js";

const LeaveSlice = createSlice({
    name: "Leave",
    initialState: {
        data: null,
        backupUser: null,
        isLoading: false,
        Success: false,
        isError: false,
        error: {
            status: false,
            message: null,
            content: null
        }
    },
    reducers: {
        clearToast: (state) => {
            state.success = { status: false, message: null, content: null };
            state.error = { status: false, message: null, content: null };
        }
    },
    extraReducers: (builder) => {
        LeaveAsyncReducer(builder, HandlePostLeave);

        LeaveAsyncReducer(builder, HandleGetLeaves);

        LeaveAsyncReducer(builder, HandleGetBackupUsers);

        LeaveAsyncReducer(builder, HandlePostLeaveStatusUpdate);
    }
});

export default LeaveSlice.reducer;
export const { clearToast } = LeaveSlice.actions;
