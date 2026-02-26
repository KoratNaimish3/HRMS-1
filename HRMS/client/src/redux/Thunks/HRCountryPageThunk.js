import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRCountryPageEndPoints } from "../apis/APIsEndpoints.js";

export const HandlePostHRCountry = createAsyncThunk('HandlePostHRCountry', async (HRCountryPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRCountryPageData;
        const response = await apiService.post(`${HRCountryPageEndPoints[apiroute]}`, data, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHRCountry = createAsyncThunk('HandleGetHRCountry', async (HRCountryPageData, { rejectWithValue }) => {
    try {
        const { apiroute} = HRCountryPageData;

        const response = await apiService.get(`${HRCountryPageEndPoints[apiroute]}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHRCountryByLimit = createAsyncThunk('HandleGetHRCountryByLimit', async (HRCountryPageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = HRCountryPageData;

        const queryString = new URLSearchParams(query).toString()


        const response = await apiService.get(`${HRCountryPageEndPoints[apiroute]}?${queryString}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});



export const HandleDeleteHRCountry = createAsyncThunk("HandleDeleteHRCountry", async (HRCountryPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRCountryPageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRCountryPageEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandlePatchHRCountry = createAsyncThunk("HandlePatchHRCountry", async (HRCountryPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRCountryPageData
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRCountryPageEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})