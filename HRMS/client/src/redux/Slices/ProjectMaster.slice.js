// src/Redux/Slices/ProjectMasterSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { HandleDeleteProjectMaster, HandleGetProjectMaster, HandlePatchProjectMaster, HandlePostProjectMaster } from "../Thunks/ProjectMasterThunk.js";
import { ProjectMasterPageAsyncReducer } from "../AsyncReducers/asyncreducer.js";

const ProjectMasterSlice = createSlice({
    name: "ProjectMaster",
    initialState: {
        data: null,
        isLoading: false,
        fetchData: false,
        success: {
            status: false,
            message: null,
            content: null
        },
        error: {
            status: false,
            message: null,
            content: null
        }
    },
    reducers: {
        clearToast: (state) => {
            state.success = { status: false, message: null, content: null };
            state.error = { status: false, message: null, content: null };
        },
       
    },

    extraReducers: (builder) => {
        ProjectMasterPageAsyncReducer(builder, HandlePostProjectMaster);

        ProjectMasterPageAsyncReducer(builder, HandleGetProjectMaster);

        ProjectMasterPageAsyncReducer(builder, HandlePatchProjectMaster);

        ProjectMasterPageAsyncReducer(builder, HandleDeleteProjectMaster);
    }
});

export default ProjectMasterSlice.reducer;
export const { clearToast  } = ProjectMasterSlice.actions;
