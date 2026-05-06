import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from '../../Utility/Api';

const initialState = {
    loading: false,
    error: null,
    message: null
};
export const resetPassword = createAsyncThunk('auth/resetPassword',
    async (credentials, thunkAPI) => {
        try {
            const res = await authService.resetPassword(credentials);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response.data.message);
        }
    }
)

const resetPasswordSlice = createSlice({
    name: 'resetPassword',
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(resetPassword.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(resetPassword.fulfilled, (state, action) => {
                state.loading = false;
                state.message = action.payload.message;
                state.error = null;
            })
            .addCase(resetPassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            });
    }
})

export default resetPasswordSlice.reducer;