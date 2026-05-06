import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from '../../Utility/Api';

const initialState = {
    loading: false,
    message: null,
    error: null,
}

//create async thunk for forgot password

export const forgetPassword = createAsyncThunk(
    'auth/forgetPassword',
    async (credentials, thunkAPI) => {
        try {
            const res = await authService.forgetPassword(credentials);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response.data.message);
        }
    }
);

const forgetPasswordSlice = createSlice({
    name: 'forgetPassword',
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(forgetPassword.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(forgetPassword.fulfilled, (state, action) => {
                state.loading = false;
                state.message = action.payload.message;
                state.error = null;
            })
            .addCase(forgetPassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            });
    }
})

// export all actions from this slice
export default forgetPasswordSlice.reducer;