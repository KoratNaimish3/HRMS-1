import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRPincodePageEndPoints } from "../apis/APIsEndpoints.js";

export const HandlePostHRpincode = createAsyncThunk('HandlePostHRpincode', async (HRpincodePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRpincodePageData;
        const response = await apiService.post(`${HRPincodePageEndPoints[apiroute]}`, data, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHRpincode = createAsyncThunk('HandleGetHRpincode', async (HRpincodePageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = HRpincodePageData;

        const queryString = new URLSearchParams(query).toString();

        const response = await apiService.get(`${HRPincodePageEndPoints[apiroute]}?${queryString}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHRPincodeBycity = createAsyncThunk('HandleGetHRPincodeBycity', async (HRpincodePageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = HRpincodePageData;

        const queryString = new URLSearchParams(query).toString();

        const response = await apiService.get(`${HRPincodePageEndPoints[apiroute]}?${queryString}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleDeleteHRpincode = createAsyncThunk("HandleDeleteHRpincode", async (HRpincodePageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRpincodePageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRPincodePageEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandlePatchHRpincode = createAsyncThunk("HandlePatchHRpincode", async (HRpincodePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRpincodePageData
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRPincodePageEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})