import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRTimezonePageEndPoints } from "../apis/APIsEndpoints.js";

export const HandlePostHRTimezone = createAsyncThunk('HandlePostHRTimezone', async (HRTimezonePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRTimezonePageData;
        const response = await apiService.post(`${HRTimezonePageEndPoints[apiroute]}`, data, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHRTimezone = createAsyncThunk('HandleGetHRTimezone', async (HRTimezonePageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = HRTimezonePageData;

        const querystring = new URLSearchParams(query).toString();

        const response = await apiService.get(`${HRTimezonePageEndPoints[apiroute]}?${querystring}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleDeleteHRTimezone = createAsyncThunk("HandleDeleteHRTimezone", async (HRTimezonePageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRTimezonePageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRTimezonePageEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandlePatchHRTimezone = createAsyncThunk("HandlePatchHRTimezone", async (HRTimezonePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRTimezonePageData
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRTimezonePageEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})