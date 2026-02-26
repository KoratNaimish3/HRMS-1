import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { ProjectResourceEndPoints } from "../apis/APIsEndpoints.js";

export const HandlePostProjectResource = createAsyncThunk(
    "HandlePostProjectResource",
    async (ProjectResourcePageData, { rejectWithValue }) => {
        try {
            const { apiroute, data } = ProjectResourcePageData;

            const response = await apiService.post(
                `${ProjectResourceEndPoints[apiroute]}`,
                data,
                { withCredentials: true }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

export const HandleGetProjectResource = createAsyncThunk(
    "HandleGetProjectResource",
    async (ProjectResourcePageData, { rejectWithValue }) => {
        try {
            const { apiroute } = ProjectResourcePageData;

            const response = await apiService.get(
                `${ProjectResourceEndPoints[apiroute]}`,
                { withCredentials: true }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

export const HandleDeleteProjectResource = createAsyncThunk(
    "HandleDeleteProjectResource",
    async (ProjectResourcePageData, { rejectWithValue }) => {
        try {
            const { apiroute } = ProjectResourcePageData;

            const RouteArray = apiroute.split(".");

            if (RouteArray.length > 0) {
                const response = await apiService.delete(
                    `${ProjectResourceEndPoints[RouteArray[0]](RouteArray[1])}`,
                    { withCredentials: true }
                );

                return response.data;
            }
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

export const HandlePatchProjectResource = createAsyncThunk(
    "HandlePatchProjectResource",
    async (ProjectResourcePageData, { rejectWithValue }) => {
        try {
            const { apiroute, data } = ProjectResourcePageData;

            const RouteArray = apiroute.split(".");

            if (RouteArray.length > 0) {
                const response = await apiService.patch(
                    `${ProjectResourceEndPoints[RouteArray[0]](RouteArray[1])}`,
                    data,
                    { withCredentials: true }
                );

                return response.data;
            }
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);