import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRCityPageEndPoints } from "../apis/APIsEndpoints.js";


export const HandlePostHRcity = createAsyncThunk('HandlePostHRcity', async (HRcityPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRcityPageData;
        const response = await apiService.post(`${HRCityPageEndPoints[apiroute]}`, data, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHRcity = createAsyncThunk('HandleGetHRcity', async (HRcityPageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = HRcityPageData;

        const queryString = new URLSearchParams(query).toString()

        const response = await apiService.get(`${HRCityPageEndPoints[apiroute]}?${queryString}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});


export const HandleGetHRCityByState = createAsyncThunk("HandleGetHRCityByState", async (statePageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = statePageData;

        const queryString = new URLSearchParams(query).toString();

        const response = await apiService.get(`${HRCityPageEndPoints[apiroute]}?${queryString}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleDeleteHRcity = createAsyncThunk("HandleDeleteHRcity", async (HRcityPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRcityPageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRCityPageEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandlePatchHRcity = createAsyncThunk("HandlePatchHRcity", async (HRcityPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRcityPageData
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRCityPageEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})