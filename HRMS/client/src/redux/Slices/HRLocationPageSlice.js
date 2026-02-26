import { createSlice } from "@reduxjs/toolkit";
import { HRLocationPageAsyncReducer } from "../AsyncReducers/asyncreducer";
import { HandleDeleteHRLocation, HandleGetHRLocation, HandlePatchHRLocation, HandlePostHRLocation } from "../Thunks/HRLocationPageThunk";


const HRLocationPageSlice = createSlice({
    name: "HRLocationPage",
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
        HRLocationPageAsyncReducer(builder, HandlePostHRLocation);
        HRLocationPageAsyncReducer(builder, HandleGetHRLocation);
        HRLocationPageAsyncReducer(builder, HandleDeleteHRLocation);
        HRLocationPageAsyncReducer(builder, HandlePatchHRLocation);
    }
});

export default HRLocationPageSlice.reducer;
export const { clearToast } = HRLocationPageSlice.actions;

