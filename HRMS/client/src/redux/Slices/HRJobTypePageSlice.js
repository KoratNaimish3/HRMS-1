import { createSlice } from "@reduxjs/toolkit";
import {
    HandleDeleteHRJobType,
    HandleGetHRJobType,
    HandlePatchHRJobType,
    HandlePostHRJobType
} from "../Thunks/HRJobTypePageThunk";
import { HRJobTypePageAsyncReducer } from "../AsyncReducers/asyncreducer";

const HRJobTypePageSlice = createSlice({
    name: "HRJobTypePage",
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
        HRJobTypePageAsyncReducer(builder, HandlePostHRJobType);
        HRJobTypePageAsyncReducer(builder, HandleGetHRJobType);
        HRJobTypePageAsyncReducer(builder, HandleDeleteHRJobType);
        HRJobTypePageAsyncReducer(builder, HandlePatchHRJobType);
    }
})


export const { clearToast } = HRJobTypePageSlice.actions;
export default HRJobTypePageSlice.reducer;
