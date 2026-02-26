import { createSlice } from "@reduxjs/toolkit";
import { HandleDeleteHRTimezone, HandleGetHRTimezone, HandlePatchHRTimezone, HandlePostHRTimezone } from "../Thunks/HRTimezonePageThunk";
import { HRTimezonePageAsyncReducer } from "../AsyncReducers/asyncreducer";

const HRTimezonePageSlice = createSlice({
    name: "HRTimezonePage",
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
            content: null
        },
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
        HRTimezonePageAsyncReducer(builder, HandlePostHRTimezone);
        HRTimezonePageAsyncReducer(builder, HandleGetHRTimezone);
        HRTimezonePageAsyncReducer(builder, HandleDeleteHRTimezone);
        HRTimezonePageAsyncReducer(builder, HandlePatchHRTimezone);
    }
})

export const { clearToast } = HRTimezonePageSlice.actions;
export default HRTimezonePageSlice.reducer