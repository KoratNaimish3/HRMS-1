import { createSlice } from "@reduxjs/toolkit";
import { HandleDeleteHRcity, HandleGetHRcity, HandleGetHRCityByState, HandlePatchHRcity, HandlePostHRcity } from "../Thunks/HRCityPageThunk";
import { HRCityPageAsyncReducer } from "../AsyncReducers/asyncreducer";


const HRCityPageSlice = createSlice({
    name: "HRCityPage",
    initialState: {
        data: null,
        cityBystate: [],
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
        HRCityPageAsyncReducer(builder, HandlePostHRcity);
        HRCityPageAsyncReducer(builder, HandleGetHRCityByState);
        HRCityPageAsyncReducer(builder, HandleGetHRcity);
        HRCityPageAsyncReducer(builder, HandleDeleteHRcity);
        HRCityPageAsyncReducer(builder, HandlePatchHRcity);
    }
});

export default HRCityPageSlice.reducer;
export const { clearToast } = HRCityPageSlice.actions;

