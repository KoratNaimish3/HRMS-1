import { createSlice } from "@reduxjs/toolkit";
import { HRHolidayPageAsyncReducer } from "../AsyncReducers/asyncreducer";
import { HandleDeleteHRHoliday, HandleGetHRHoliday, HandlePatchHRHoliday, HandlePostHRHoliday } from "../Thunks/HRHolidayPageThunk";


const HRHolidayPageSlice = createSlice({
    name: "HRHolidayPage",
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
        HRHolidayPageAsyncReducer(builder, HandlePostHRHoliday);
        HRHolidayPageAsyncReducer(builder, HandleGetHRHoliday);
        HRHolidayPageAsyncReducer(builder, HandleDeleteHRHoliday);
        HRHolidayPageAsyncReducer(builder, HandlePatchHRHoliday);
    }
});

export const { clearToast } = HRHolidayPageSlice.actions;

export default HRHolidayPageSlice.reducer;
