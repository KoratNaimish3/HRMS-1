
import { createSlice } from "@reduxjs/toolkit";
import { HandleDeleteProjectResource, HandleGetProjectResource, HandlePatchProjectResource, HandlePostProjectResource } from "../Thunks/ProjectResourceThunk";
import { ProjectResourcePageAsyncReducer } from "../AsyncReducers/asyncreducer";



const ProjectResourceSlice = createSlice({
    name: "ProjectResource",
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
         clearFetchData: (state) => {
            state.fetchData = false
        }
    },
    extraReducers: (builder) => {

        ProjectResourcePageAsyncReducer(builder, HandlePostProjectResource);

        ProjectResourcePageAsyncReducer(builder, HandleGetProjectResource);

        ProjectResourcePageAsyncReducer(builder, HandlePatchProjectResource);

        ProjectResourcePageAsyncReducer(builder, HandleDeleteProjectResource);

    }
});

export default ProjectResourceSlice.reducer;
export const { clearToast , clearFetchData } = ProjectResourceSlice.actions;