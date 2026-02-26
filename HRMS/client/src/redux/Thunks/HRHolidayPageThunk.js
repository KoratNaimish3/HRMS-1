import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRHolidayPageEndPoints } from "../apis/APIsEndpoints.js";


export const HandlePostHRHoliday = createAsyncThunk('HandlePostHRHoliday', async (HRHolidayPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRHolidayPageData;
        const response = await apiService.post(`${HRHolidayPageEndPoints[apiroute]}`, data, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHRHoliday = createAsyncThunk('HandleGetHRHoliday', async (HRHolidayPageData, { rejectWithValue }) => {
    try {
        const { apiroute , query } = HRHolidayPageData;

         const queryString = new URLSearchParams(query).toString()
        const response = await apiService.get(`${HRHolidayPageEndPoints[apiroute]}?${queryString}`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetCurrentYearHolidays = createAsyncThunk("HandleGetCurrentYearHolidays", async (HRHolidayPageData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = HRHolidayPageData;
        let url = `${HRHolidayPageEndPoints[apiroute]}`;
        
        // Add query parameters if provided
        if (query) {
            const queryString = new URLSearchParams(query).toString();
            url += `?${queryString}`;
        }
        
        const response = await apiService.get(url, { withCredentials: true });
        return response.data;
    } catch (error) {
        console.error("Get Current Year Holidays Error:", error);
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleDeleteHRHoliday = createAsyncThunk("HandleDeleteHRHoliday", async (HRHolidayPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRHolidayPageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRHolidayPageEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandlePatchHRHoliday = createAsyncThunk("HandlePatchHRHoliday", async (HRHolidayPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRHolidayPageData
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRHolidayPageEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})