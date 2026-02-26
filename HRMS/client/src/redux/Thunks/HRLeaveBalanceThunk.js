import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRLeaveBalanceEndPoints } from "../apis/APIsEndpoints.js";

export const HandlePostHRLeaveBalance = createAsyncThunk('HandlePostHRLeaveBalance', async (HRLeaveBalancePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRLeaveBalancePageData;
        const response = await apiService.post(`${HRLeaveBalanceEndPoints[apiroute]}`, data, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHRLeaveBalance = createAsyncThunk('HandleGetHRLeaveBalance', async (HRLeaveBalancePageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = HRLeaveBalancePageData;

        const querystring = new URLSearchParams(query).toString()

        const response = await apiService.get(`${HRLeaveBalanceEndPoints[apiroute]}?${querystring}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleDeleteHRLeaveBalance = createAsyncThunk("HandleDeleteHRLeaveBalance", async (HRLeaveBalancePageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRLeaveBalancePageData;
console.log("apiii",apiroute)
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRLeaveBalanceEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandlePatchHRLeaveBalance = createAsyncThunk("HandlePatchHRLeaveBalance", async (HRLeaveBalancePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRLeaveBalancePageData
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRLeaveBalanceEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})