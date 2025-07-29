import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import api from '../../Utils/api';

const user = JSON.parse(localStorage.getItem('user'));

export const register = createAsyncThunk(
    'auth/register',
    async(userData,thunkapi)=>{
        try{
            const response = await api.post('/auth/register',userData);
            return response.data; 
        }catch(err){
            const message = err.response?.data?.message || err.message || err.toString();
            return thunkapi.rejectWithValue(message);
        }
    }
);

export const login = createAsyncThunk(
    'auth/login',
    async(userData,thunkapi)=>{
        try{
            const response = await api.post('/auth/login',userData);
            if(response.data.token){
                localStorage.setItem('user',JSON.stringify(response.data));
            }
            return response.data;
        }catch(err){
            const message = err.response?.data?.message || err.message || err.toString();
            return thunkapi.rejectWithValue(message);
        }
    }   
)

export const logout = createAsyncThunk(
    'auth/logout' ,
    async()=>{
        localStorage.removeItem('user');
    }
)

export const fetchMe = createAsyncThunk(
    'auth/getMe',
    async(_,thunkapi)=>{
        try{
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            if(!token){
                return thunkapi.rejectWithValue('No Token Found');
            }
            const response = await api.get('auth/getMe');
            return response.data;
        }catch(err){
            const message = err.response?.data?.message || err.message || err.toString();
            localStorage.removeItem('user');
            return thunkapi.rejectWithValue(message);
        }
    }
)

const authSlice = createSlice({
    name :'auth',
    initialState:{
        user : user ? user :null,
        isAuthenticated : user ? true : false,
        isLoading : false ,
        error : null,
    },
    reducers:{
        clearAuthError:(state)=>{
            state.error = null;
        }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(register.pending , (state)=>{
            state.isLoading = true;
            state.error = null;
        })
        .addCase(register.fulfilled , (state , action )=>{
            state.isLoading = false;
        })
        .addCase(register.rejected ,(state,action)=>{
            state.isLoading = false;
            state.error = action.payload;
        })
         .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error = action.payload;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchMe.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = { ...state.user, ...action.payload }; 
      })
      .addCase(fetchMe.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error = action.payload;
      });
    }
});

export const {clearAuthError} = authSlice.actions;
export default authSlice.reducer;