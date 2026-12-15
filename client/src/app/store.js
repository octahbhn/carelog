import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import dashboardReducer from '../features/dashboard/dashboardSlice';
import logbookReducer from '../features/logbook/logbookSlice';
import pemeriksaanReducer from '../features/pemeriksaan/pemeriksaanSlice';
import wargaReducer from '../features/warga/wargaSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    logbook: logbookReducer,
    warga: wargaReducer,
    pemeriksaan: pemeriksaanReducer,
  },
});

export default store;
