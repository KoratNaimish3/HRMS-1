import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { ProjectMasterEndPoints } from "../apis/APIsEndpoints.js";


export const HandlePostProjectMaster = createAsyncThunk('HandlePostProjectMaster', async (ProjectMasterPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = ProjectMasterPageData;

        const response = await apiService.post(`${ProjectMasterEndPoints[apiroute]}`, data, {
            withCredentials: true
        });

        return response.data;

    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetProjectMaster = createAsyncThunk('HandleGetProjectMaster', async (ProjectMasterPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = ProjectMasterPageData;

        const response = await apiService.get(`${ProjectMasterEndPoints[apiroute]}`, {
            withCredentials: true
        });

        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleDeleteProjectMaster = createAsyncThunk("HandleDeleteProjectMaster", async (ProjectMasterPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = ProjectMasterPageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${ProjectMasterEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandlePatchProjectMaster = createAsyncThunk("HandlePatchProjectMaster", async (ProjectMasterPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = ProjectMasterPageData
        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${ProjectMasterEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            })
            return response.data
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})