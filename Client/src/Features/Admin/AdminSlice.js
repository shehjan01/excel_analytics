import {createSlice , createAsyncThunk} from '@reduxjs/toolkit'
import api from '../../Utils/api';

export const fetchAllUsers = createAsyncThunk(
    'users/fetchAllUsers',
    async(FromData,thunkapi)=>{
        try{
            const response = await api.get('users/getAllUsers' , FromData);
            return response.data;
        }catch(err){
            const message = err.response?.data?.message || err.message || err.toString();
            return thunkapi.rejectWithValue(message);
        }
    }
)

export const getUserById = createAsyncThunk(
    'users/getUserById',
    async(userId,thunkapi)=>{
        try{
            const response = await api.get(`users/getUserById/${userId}`);
            return response.data;
        }catch(err){
            const message = err.response?.data?.message || err.message || err.toString();
            return thunkapi.rejectWithValue(message);
        }
    }
)

export const getUserByName = createAsyncThunk(
    'users/getUserByName',
    async(username,thunkapi)=>{
        try{
            const response = await api.get('users/getUserByName',{username});
            return response.data;
        }catch(err){
            const message = err.response?.data?.message || err.message || err.toString();
            return thunkapi.rejectWithValue(message);
        }
    }
)


export const updateUserRole = createAsyncThunk(
    'users/updateUserRole',
    async({userId,role},thunkapi)=>{
        try{    
            const response = await api.put(`/users/users/${userId}/role`,{role});
            return response.data;
        }catch(err){
            const message = err.response?.data?.message || err.message || err.toString();
            return thunkapi.rejectWithValue(message);
        }
    }
)

export const deleteUser = createAsyncThunk(
  'admin/deleteUser',
  async (userId, thunkAPI) => {
    try {
      const response = await api.delete(`/users/user/${userId}`);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const fetchAllReports = createAsyncThunk(
  'admin/fetchAllReports',
  async (_, thunkAPI) => {
    try {
      const response = await api.get('/users/reports');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    users: [],
    selectedUser: null,
    allReports: [],
    isLoading: false,
    error: null,
    message: null,
  },
  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    },
    clearAdminMessage: (state) => {
      state.message = null;
    },
    clearSelectedUser: (state) => {
      state.selectedUser = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.users = [];
      })

      .addCase(getUserById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.message = null;
        state.selectedUser = null;
      })
      .addCase(getUserById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedUser = action.payload;
      })
      .addCase(getUserById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.selectedUser = null;
      })

      .addCase(getUserByName.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.message = null;
        state.selectedUser = null;
      })
      .addCase(getUserByName.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedUser = action.payload;
      })
      .addCase(getUserByName.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.selectedUser = null;
      })

      .addCase(updateUserRole.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(updateUserRole.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message || 'User role updated successfully!';
        state.users = state.users.map(user =>
          user.user_id === action.payload.user.user_id ? { ...user, role: action.payload.user.role } : user
        );
        if (state.selectedUser && state.selectedUser.user_id === action.payload.user.user_id) {
          state.selectedUser = { ...state.selectedUser, role: action.payload.user.role };
        }
      })
      .addCase(updateUserRole.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(deleteUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message || 'User deleted successfully!';
        state.users = state.users.filter(user => user.user_id !== action.meta.arg);
        if (state.selectedUser && state.selectedUser.user_id === action.meta.arg) {
          state.selectedUser = null;
        }
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(fetchAllReports.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllReports.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allReports = action.payload;
      })
      .addCase(fetchAllReports.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.allReports = [];
      });
  },
});

export const { clearAdminError, clearAdminMessage, clearSelectedUser } = adminSlice.actions;
export default adminSlice.reducer;