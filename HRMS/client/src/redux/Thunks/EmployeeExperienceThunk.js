import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { EmployeeExperienceEndPoints } from "../apis/APIsEndpoints.js";



export const HandlePostHREmpExp = createAsyncThunk('HandlePostHREmpExp', async (HREmpExpPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HREmpExpPageData;
        const response = await apiService.post(`${EmployeeExperienceEndPoints[apiroute]}`, data, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHREmpExp = createAsyncThunk('HandleGetHREmpExp', async (HREmpExpPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HREmpExpPageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.get(`${EmployeeExperienceEndPoints[RouteArray[0]](RouteArray[1])}`, { withCredentials: true });
            return response.data;
        }
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleDeleteHREmpExp = createAsyncThunk("HandleDeleteHREmpExp", async (HREmpExpPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HREmpExpPageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${EmployeeExperienceEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandlePatchHREmpExp = createAsyncThunk("HandlePatchHREmpExp", async (HREmpExpPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HREmpExpPageData
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${EmployeeExperienceEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})