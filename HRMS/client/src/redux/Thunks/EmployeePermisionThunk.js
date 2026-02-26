import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { EmployeePermissionEndPoints } from "../apis/APIsEndpoints.js";



export const HandlePostHREmpPermission = createAsyncThunk('HandlePostHREmpPermission', async (HREmpPermissionPageData, { rejectWithValue }) => {
    try {
        const { apiroute, data } = HREmpPermissionPageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.post(`${EmployeePermissionEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
                withCredentials: true
            });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

export const HandleGetHREmpPermission = createAsyncThunk('HandleGetHREmpPermission', async (HREmpPermissionPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HREmpPermissionPageData;

        const response = await apiService.get(`${EmployeePermissionEndPoints[apiroute]}`, { withCredentials: true });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});


export const HandleGetHRIndividualEmpPermission = createAsyncThunk('HandleGetHRIndividualEmpPermission', async (HREmpPermissionPageData, { rejectWithValue }) => {
    try {
        const { apiroute } = HREmpPermissionPageData;

        const RouteArray = apiroute.split(".")
        if (RouteArray.length > 0) {
            const response = await apiService.get(`${EmployeePermissionEndPoints[RouteArray[0]](RouteArray[1])}`, {
                withCredentials: true
            });
            return response.data;
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});


// export const HandleDeleteHREmpPermission = createAsyncThunk("HandleDeleteHREmpPermission", async (HREmpPermissionPageData, { rejectWithValue }) => {
//     try {
//         const { apiroute } = HREmpPermissionPageData;

//         const RouteArray = apiroute.split(".")
//         if (RouteArray.length > 0) {
//             const response = await apiService.delete(`${EmployeePermissionEndPoints[RouteArray[0]](RouteArray[1])}`, {
//                 withCredentials: true
//             })
//             return response.data
//         }
//     } catch (error) {
//         return rejectWithValue(error.response.data);
//     }
// });

// export const HandlePatchHREmpPermission = createAsyncThunk("HandlePatchHREmpPermission", async (HREmpPermissionPageData, { rejectWithValue }) => {
//     try {
//         const { apiroute, data } = HREmpPermissionPageData
//         console.log(apiroute)
//         const RouteArray = apiroute.split(".")
//         if (RouteArray.length > 0) {
//             const response = await apiService.patch(`${EmployeePermissionEndPoints[RouteArray[0]](RouteArray[1])}`, data, {
//                 withCredentials: true
//             })
//             return response.data
//         }
//     } catch (error) {
//         return rejectWithValue(error.response.data);
//     }
// })