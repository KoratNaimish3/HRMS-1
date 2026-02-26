import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRUserTypePageEndPoints } from "../apis/APIsEndpoints.js";

export const HandlePostHRUserType = createAsyncThunk('HandlePostHRUserType', async (HRUserTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRUserTypePageData;
        const response = await apiService.post(`${HRUserTypePageEndPoints[apiroute]}`, data, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHRUserType = createAsyncThunk('HandleGetHRUserType', async (HRUserTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = HRUserTypePageData;

        const querystring = new URLSearchParams(query).toString()

        const response = await apiService.get(`${HRUserTypePageEndPoints[apiroute]}?${querystring}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleDeleteHRUserType = createAsyncThunk("HandleDeleteHRUserType", async (HRUserTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRUserTypePageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRUserTypePageEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandlePatchHRUserType = createAsyncThunk("HandlePatchHRUserType", async (HRUserTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRUserTypePageData
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRUserTypePageEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})