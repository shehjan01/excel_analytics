import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../Features/Auth/AuthSlice';
import adminReducer from '../Features/Admin/AdminSlice';
import excelSlice from '../Features/Excel/ExcelSlice';

const store = configureStore({
    reducer:{
        auth:authReducer,
        excel:excelSlice,
        admin:adminReducer,
    },
    devTools:process.env.NODE_ENV!=='production',    
})

export default store;
