import { createSlice } from "@reduxjs/toolkit";
import { HandleDeleteHRUserType, HandleGetHRUserType, HandlePatchHRUserType, HandlePostHRUserType } from "../Thunks/HRUserTypeThunk";
import { HRUserTypePageAsyncReducer } from "../AsyncReducers/asyncreducer";


const HRUserTypePageSlice = createSlice({
    name: "HRUserTypePage",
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
        },
    },
    extraReducers: (builder) => {
        HRUserTypePageAsyncReducer(builder, HandlePostHRUserType);
        HRUserTypePageAsyncReducer(builder, HandleGetHRUserType);
        HRUserTypePageAsyncReducer(builder, HandleDeleteHRUserType);
        HRUserTypePageAsyncReducer(builder, HandlePatchHRUserType);
    },
});

export const { clearToast } = HRUserTypePageSlice.actions;
export default HRUserTypePageSlice.reducer;
