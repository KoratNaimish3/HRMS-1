import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRLeaveTypePageEndPoints } from "../apis/APIsEndpoints.js";

export const HandlePostHRLeaveType = createAsyncThunk("HandlePostHRLeaveType", async (HRLeaveTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRLeaveTypePageData;

        const response = await apiService.post(`${HRLeaveTypePageEndPoints[apiroute]}`, data, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleGetHRLeaveType = createAsyncThunk(
    "HandleGetHRLeaveType",
    async (HRLeaveTypePageData, { rejectWithValue }) => {
        try {
            const { apiroute, query } = HRLeaveTypePageData;

            const response = await apiService.get(
                HRLeaveTypePageEndPoints[apiroute],
                {
                    params: query, // axios handles query string automatically
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data);
        }
    }
);


export const HandleGetHRActiveLeaveType = createAsyncThunk("HandleGetHRActiveLeaveType", async (HRActiveLeaveTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRActiveLeaveTypePageData;
        const response = await apiService.get(`${HRLeaveTypePageEndPoints[apiroute]}`, { withCredentials: true });

        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);


export const HandleDeleteHRLeaveType = createAsyncThunk("HandleDeleteHRLeaveType", async (HRLeaveTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRLeaveTypePageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRLeaveTypePageEndPoints[RouteArray[0]](RouteArray[1])}`, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandlePatchHRLeaveType = createAsyncThunk("HandlePatchHRLeaveType", async (HRLeaveTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRLeaveTypePageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRLeaveTypePageEndPoints[RouteArray[0]](RouteArray[1])}`, data, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);
