import { createSlice } from '@reduxjs/toolkit';
import { HREmpPermissionPageAsyncReducer } from '../AsyncReducers/asyncreducer';
import { HandleGetHREmpPermission, HandleGetHRIndividualEmpPermission, HandlePostHREmpPermission } from '../Thunks/EmployeePermisionThunk';

const experienceSlice = createSlice({
    name: 'Permission',
    initialState: {
        data: null,
        EmpPermission: [],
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
    extraReducers: (builder) => {
        HREmpPermissionPageAsyncReducer(builder, HandleGetHREmpPermission)
        HREmpPermissionPageAsyncReducer(builder, HandlePostHREmpPermission)
        HREmpPermissionPageAsyncReducer(builder, HandleGetHRIndividualEmpPermission)
    }
})

export default experienceSlice.reducer