import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../apis/APIService.js";
import { HREndPoints } from "../apis/APIsEndpoints.js";
import { saveUserSession, clearUserSession } from "../../utils/userStorage";

export const HandleGetHumanResources = createAsyncThunk("HandleGetHumanResources", async (HRData, { rejectWithValue }) => {
    try {
        const { apiroute } = HRData;
        const response = await apiService.get(`${HREndPoints[apiroute]}`, {
            withCredentials: true
        });

        // Clear stored session on explicit logout
        if (apiroute === "LOGOUT" && response.data?.logout) {
            clearUserSession();
        }

        return response.data;
    }
    catch (error) {
        return rejectWithValue(error.response.data);
    }
})


export const HandlePostHumanResources = createAsyncThunk("HandlePostHumanResources", async (HRData, { rejectWithValue }) => {
    try {
        const { apiroute, data, type } = HRData
        if (type == "resetpassword") {
            const response = await apiService.post(`${HREndPoints.RESET_PASSWORD(apiroute)}`, data, { 
                withCredentials: true
            })
            return response.data
        }
        else {
            const response = await apiService.post(`${HREndPoints[apiroute]}`, data, {
                withCredentials: true
            })

            // On successful login, store minimal HR profile in localStorage
            if (apiroute === "LOGIN" && response.data?.success && response.data?.data) {
                const hr = response.data.data;
                saveUserSession({
                    id: hr._id,
                    firstName: hr.firstname,
                    lastName: hr.lastname,
                    email: hr.email,
                    role: hr.role,
                    currentCountryId: hr.current?.currentCountryId || null,
                    currentStateId: hr.current?.currentStateId || null,
                    currentAddress: hr.current?.currentaddress || null,
                    permanentCountryId: hr.permanent?.permanentCountryId || null,
                    permanentStateId: hr.permanent?.permanentStateId || null,
                    permanentAddress: hr.permanent?.permanentaddress || null,
                });
            }

            return response.data 
        }
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
})

export const HandlePutHumanResources = createAsyncThunk("HandlePutHumanResources", async (HRData, { rejectWithValue }) => { })

export const HandlePatchHumanResources = createAsyncThunk("HandlePutHumanResources", async (HRData, { rejectWithValue }) => { })

export const HandleDeleteHumanResources = createAsyncThunk("HandlePutHumanResources", async (HRData, { rejectWithValue }) => { })