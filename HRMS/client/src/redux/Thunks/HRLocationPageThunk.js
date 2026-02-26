import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRLocationPageEndPoints } from "../apis/APIsEndpoints.js";



export const HandlePostHRLocation = createAsyncThunk("HandlePostHRLocation", async (HRLocationPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRLocationPageData;

        const response = await apiService.post(`${HRLocationPageEndPoints[apiroute]}`, data, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleGetHRLocation = createAsyncThunk("HandleGetHRLocation", async (HRLocationPageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = HRLocationPageData;

        const queryString = new URLSearchParams(query).toString();

        const response = await apiService.get(`${HRLocationPageEndPoints[apiroute]}?${queryString}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleDeleteHRLocation = createAsyncThunk("HandleDeleteHRLocation", async (HRLocationPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRLocationPageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRLocationPageEndPoints[RouteArray[0]](RouteArray[1])}`, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandlePatchHRLocation = createAsyncThunk("HandlePatchHRLocation", async (HRLocationPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRLocationPageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRLocationPageEndPoints[RouteArray[0]](RouteArray[1])}`, data, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);
