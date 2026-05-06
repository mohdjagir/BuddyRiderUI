import { configureStore } from '@reduxjs/toolkit';
import RootReducer from './RootReducer';
import { persistStore } from 'redux-persist';
export const store = configureStore({
  reducer: RootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),

});

export const persistor = persistStore(store);