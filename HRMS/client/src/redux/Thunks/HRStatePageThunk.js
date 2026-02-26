import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRStatePageEndPoints } from "../apis/APIsEndpoints.js";

// Create State
export const HandlePostHRState = createAsyncThunk("HandlePostHRState", async (statePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = statePageData;
        const response = await apiService.post(`${HRStatePageEndPoints[apiroute]}`, data, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

// Get All States
export const HandleGetHRState = createAsyncThunk("HandleGetHRState", async (statePageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = statePageData;

        const queryString = new URLSearchParams(query).toString();

        const response = await apiService.get( `${HRStatePageEndPoints[apiroute]}?${queryString}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);


export const HandleGetHRStateByCountry = createAsyncThunk("HandleGetHRStateByCountry", async (statePageData, { rejectWithValue }) => {
    try {
        const { apiroute, query} = statePageData;

        const queryString = new URLSearchParams(query).toString();

        const response = await apiService.get( `${HRStatePageEndPoints[apiroute]}?${queryString}`, { withCredentials: true });
        return response.data;
        
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

// Delete State
export const HandleDeleteHRState = createAsyncThunk("HandleDeleteHRState", async (statePageData, { rejectWithValue }) => {
    try {
        const { apiroute } = statePageData;
        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRStatePageEndPoints[RouteArray[0]](RouteArray[1])}`, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

// Update State
export const HandlePatchHRState = createAsyncThunk("HandlePatchHRState", async (statePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = statePageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRStatePageEndPoints[RouteArray[0]](RouteArray[1])}`, data, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);
