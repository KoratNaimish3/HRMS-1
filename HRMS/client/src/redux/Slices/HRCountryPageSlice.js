import { createSlice } from "@reduxjs/toolkit";
import { HRCountryPageAsyncReducer } from "../AsyncReducers/asyncreducer";
import { HandleDeleteHRCountry, HandleGetHRCountry, HandleGetHRCountryByLimit, HandlePatchHRCountry, HandlePostHRCountry } from "../Thunks/HRCountryPageThunk";

const HRCountryPageSlice = createSlice({
    name: "HRCountryPage",
    initialState: {
        data: null,
        countryByLimit:[],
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
        HRCountryPageAsyncReducer(builder, HandlePostHRCountry);
        HRCountryPageAsyncReducer(builder, HandleGetHRCountry);
        HRCountryPageAsyncReducer(builder, HandleDeleteHRCountry);
        HRCountryPageAsyncReducer(builder, HandlePatchHRCountry);
        HRCountryPageAsyncReducer(builder, HandleGetHRCountryByLimit);
    }
})

export default HRCountryPageSlice.reducer
export const { clearToast } = HRCountryPageSlice.actions;