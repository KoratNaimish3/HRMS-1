import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRJobTypePageEndPoints } from "../apis/APIsEndpoints.js";

export const HandlePostHRJobType = createAsyncThunk("HandlePostHRJobType", async (HRJobTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRJobTypePageData;

        const response = await apiService.post(`${HRJobTypePageEndPoints[apiroute]}`, data, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleGetHRJobType = createAsyncThunk("HandleGetHRJobType", async (HRJobTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute , query } = HRJobTypePageData;
        const queryString = new URLSearchParams(query).toString();


        const response = await apiService.get(`${HRJobTypePageEndPoints[apiroute]}?${queryString}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleDeleteHRJobType = createAsyncThunk("HandleDeleteHRJobType", async (HRJobTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRJobTypePageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRJobTypePageEndPoints[RouteArray[0]](RouteArray[1])}`, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandlePatchHRJobType = createAsyncThunk("HandlePatchHRJobType", async (HRJobTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRJobTypePageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRJobTypePageEndPoints[RouteArray[0]](RouteArray[1])}`, data, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);
