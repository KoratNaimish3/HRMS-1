import { createSlice } from "@reduxjs/toolkit";
import {
    HandleDeleteHRState,
    HandleGetHRState,
    HandleGetHRStateByCountry,
    HandlePatchHRState,
    HandlePostHRState
} from "../Thunks/HRStatePageThunk";
import { HRStatePageAsyncReducer } from "../AsyncReducers/asyncreducer";

const HRStatePageSlice = createSlice({
    name: "HRStatePage",
    initialState: {
        data: null,
        stateByCountry:[],
        currentStateByCountry:[],
        permnentStateByCountry:[],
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
        HRStatePageAsyncReducer(builder, HandlePostHRState);
        HRStatePageAsyncReducer(builder, HandleGetHRState);
        HRStatePageAsyncReducer(builder, HandleDeleteHRState);
        HRStatePageAsyncReducer(builder, HandlePatchHRState);
        HRStatePageAsyncReducer(builder, HandleGetHRStateByCountry);
    }
});


export const { clearToast } = HRStatePageSlice.actions;
export default HRStatePageSlice.reducer;
