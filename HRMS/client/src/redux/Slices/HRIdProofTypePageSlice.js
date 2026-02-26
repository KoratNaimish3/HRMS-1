import { createSlice } from "@reduxjs/toolkit";
import { HandleDeleteHRIdProofType, HandleGetHRIdProofType, HandlePatchHRIdProofType, HandlePostHRIdProofType } from "../Thunks/HRIdProofType";
import { HRIdProofTypePageAsyncReducer } from "../AsyncReducers/asyncreducer";


const HRIdProofTypePageSlice = createSlice({
    name: "HRIdProofTypePage",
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
        HRIdProofTypePageAsyncReducer(builder, HandlePostHRIdProofType);
        HRIdProofTypePageAsyncReducer(builder, HandleGetHRIdProofType);
        HRIdProofTypePageAsyncReducer(builder, HandleDeleteHRIdProofType);
        HRIdProofTypePageAsyncReducer(builder, HandlePatchHRIdProofType);
    }
})


export const { clearToast } = HRIdProofTypePageSlice.actions;
export default HRIdProofTypePageSlice.reducer;
