import { createAsyncThunk } from "@reduxjs/toolkit";
import { leavePageEndPoints } from "../apis/APIsEndpoints.js";
import { apiService } from "../apis/APIService.js";


export const HandleGetLeaves = createAsyncThunk("leave/getLeaves", async (LeaveData, { rejectWithValue }) => {
    try {
        const { apiroute, query } = LeaveData

        const queryString = new URLSearchParams(query).toString()
        const response = await apiService.get(`${leavePageEndPoints[apiroute]}?${queryString}`, {
            withCredentials: true
        })
        return response.data
    }

    catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleGetMyLeaves = createAsyncThunk(
    "leave/getMyLeaves",
    async (LeaveData, { rejectWithValue }) => {
        try {
            const { apiroute, query = {}, employeeId } = LeaveData;

            // Remove empty values
            const cleanedQuery = Object.fromEntries(
                Object.entries(query).filter(
                    ([_, value]) =>
                        value !== undefined &&
                        value !== null &&
                        value !== "" &&
                        value !== "all"
                )
            );

            const queryString = new URLSearchParams(cleanedQuery).toString();

            const url = queryString
                ? `${leavePageEndPoints[apiroute](employeeId)}?${queryString}`
                : leavePageEndPoints[apiroute](employeeId);

            const response = await apiService.get(url, {
                withCredentials: true,
            });

            return response.data;
        } catch (error) {
            console.log(error);
            return rejectWithValue(error.response?.data || "Something went wrong");
        }
    }
);

export const HandleGetUsedLeave = createAsyncThunk("leave/GetUsedLeave", async (LeaveData, { rejectWithValue }) => {
    try {
        const { apiroute, employeeId } = LeaveData

        const response = await apiService.get(`${leavePageEndPoints[apiroute](employeeId)}`, {
            withCredentials: true
        })
        return response.data
    }
    catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleGetLeaveHistory = createAsyncThunk("leave/GetHistory", async (LeaveData, { rejectWithValue }) => {
    try {
        const { apiroute, query = {} } = LeaveData;

            // Remove empty values
            const cleanedQuery = Object.fromEntries(
                Object.entries(query).filter(
                    ([_, value]) =>
                        value !== undefined &&
                        value !== null &&
                        value !== "" &&
                        value !== "all"
                )
            );

            const queryString = new URLSearchParams(cleanedQuery).toString();

            const url = `${leavePageEndPoints[apiroute]}?${queryString}`;

            const response = await apiService.get(url, {
                withCredentials: true,
            });

            return response.data;
    }
    catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data);
    }
}
);

export const HandlePostLeave = createAsyncThunk("leave/postLeave", async (LeaveData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = LeaveData
        const response = await apiService.post(`${leavePageEndPoints[apiroute]}`, data, {
            withCredentials: true
        })
        return response.data
    } catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data);
    }
})


export const HandleReRequestLeave = createAsyncThunk("leave/reRequestLeave", async (LeaveData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = LeaveData
        const response = await apiService.post(`${leavePageEndPoints[apiroute]}`, data, {
            withCredentials: true
        })
        return response.data
    } catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data);
    }
})

export const HandleGetBackupUsers = createAsyncThunk("leave/GetBackupUsers", async (LeaveData, { rejectWithValue }) => {
    try {
        const { apiroute } = LeaveData
        const response = await apiService.get(`${leavePageEndPoints[apiroute]}`, {
            withCredentials: true
        })
        return response.data
    }

    catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data);
    }
}
);

export const HandlePostLeaveStatusUpdate = createAsyncThunk("leave/PostLeaveStatusUpdate", async (LeaveData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = LeaveData
        const response = await apiService.post(`${leavePageEndPoints[apiroute]}`, data, {
            withCredentials: true
        })
        return response.data
    }

    catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data);
    }
}
);

export const HandleGetChildUsers = createAsyncThunk("leave/getChildUsers", async (LeaveData, { rejectWithValue }) => {
    try {

        const { apiroute, query = {} } = LeaveData;

        // Remove empty values
        const cleanedQuery = Object.fromEntries(
            Object.entries(query).filter(
                ([_, value]) =>
                    value !== undefined &&
                    value !== null &&
                    value !== "" &&
                    value !== "all"
            )
        );

        const queryString = new URLSearchParams(cleanedQuery).toString();

        const url = queryString
            ? `${leavePageEndPoints[apiroute]}?${queryString}`
            : leavePageEndPoints[apiroute];

        const response = await apiService.get(url, {
            withCredentials: true,
        });
        return response.data
    }

    catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data);
    }
}
);