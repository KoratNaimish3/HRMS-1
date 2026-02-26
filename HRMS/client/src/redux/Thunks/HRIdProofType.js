import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HRidProofTypePageEndPoints } from "../apis/APIsEndpoints.js";


export const HandlePostHRIdProofType = createAsyncThunk("HandlePostHRIdProofType", async (HRIdProofTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRIdProofTypePageData;

        const response = await apiService.post(`${HRidProofTypePageEndPoints[apiroute]}`, data, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleGetHRIdProofType = createAsyncThunk("HandleGetHRIdProofType", async (HRIdProofTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute , query } = HRIdProofTypePageData;
        const queryString = new URLSearchParams(query).toString();


        const response = await apiService.get(`${HRidProofTypePageEndPoints[apiroute]}?${queryString}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleDeleteHRIdProofType = createAsyncThunk("HandleDeleteHRIdProofType", async (HRIdProofTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRIdProofTypePageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.delete(`${HRidProofTypePageEndPoints[RouteArray[0]](RouteArray[1])}`, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);

export const HandlePatchHRIdProofType = createAsyncThunk("HandlePatchHRIdProofType", async (HRIdProofTypePageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HRIdProofTypePageData;

        const RouteArray = apiroute.split(".");
        if (RouteArray.length > 0) {
            const response = await apiService.patch(`${HRidProofTypePageEndPoints[RouteArray[0]](RouteArray[1])}`, data, { withCredentials: true });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
}
);
