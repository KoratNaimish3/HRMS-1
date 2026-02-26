import { createSlice } from '@reduxjs/toolkit';
import { HREmpExpPageAsyncReducer } from '../AsyncReducers/asyncreducer';
import { HandleDeleteHREmpExp, HandleGetHREmpExp, HandlePatchHREmpExp, HandlePostHREmpExp } from '../Thunks/EmployeeExperienceThunk';

const experienceSlice = createSlice({
    name: 'experience',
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
    extraReducers: (builder) => {
        HREmpExpPageAsyncReducer(builder, HandlePostHREmpExp)
        HREmpExpPageAsyncReducer(builder, HandleGetHREmpExp)
        HREmpExpPageAsyncReducer(builder, HandlePatchHREmpExp)
        HREmpExpPageAsyncReducer(builder, HandleDeleteHREmpExp)
    }
})

export default experienceSlice.reducer