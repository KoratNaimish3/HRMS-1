import { createSlice } from "@reduxjs/toolkit";
import { HandleDeleteHRpincode, HandleGetHRpincode, HandleGetHRPincodeBycity, HandlePatchHRpincode, HandlePostHRpincode } from "../Thunks/HRPincodePageThunk";
import { HRPincodePageAsyncReducer } from "../AsyncReducers/asyncreducer";


const HRPincodePageSlice = createSlice({
    name: "HRPincodePage",
    initialState: {
        data: null,
        PincodeByCity: [],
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
        HRPincodePageAsyncReducer(builder, HandlePostHRpincode);
        HRPincodePageAsyncReducer(builder, HandleGetHRpincode);
        HRPincodePageAsyncReducer(builder, HandleGetHRPincodeBycity);
        HRPincodePageAsyncReducer(builder, HandleDeleteHRpincode);
        HRPincodePageAsyncReducer(builder, HandlePatchHRpincode);
    }
});


export const { clearToast } = HRPincodePageSlice.actions;

export default HRPincodePageSlice.reducer;
