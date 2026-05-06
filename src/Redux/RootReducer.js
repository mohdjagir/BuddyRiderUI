import { combineReducers } from "redux";
import authReducer from "./AuthSlice/AuthSlice";
import registerReducer from "./AuthSlice/Register";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer } from 'redux-persist';
import forgetPasswordSlice from "./AuthSlice/ForgotPassword";
import resetPasswordSlice from "./AuthSlice/ResetPassword";
const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['auth'], // persist only auth
};
const rootReducer = combineReducers({
    auth: authReducer,
    register: registerReducer,
    forgetPassword: forgetPasswordSlice,
    resetPassword: resetPasswordSlice,
});

export default persistConfig ? persistReducer(persistConfig, rootReducer) : rootReducer;