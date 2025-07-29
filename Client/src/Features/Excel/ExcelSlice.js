import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from '../../Utils/api';

// File Upload Action
export const uploadFile = createAsyncThunk(
  'excel/uploadFile',
  async (formData, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const response = await api.post('/excel/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${auth.user.token}`
        }
      });
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || err.toString();
      return rejectWithValue(message);
    }
  }
);

// Fetch User Files Action
export const fetchUserFiles = createAsyncThunk(
  'excel/fetchUserFiles',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const response = await api.get('/excel/my-files', {
        headers: {
          Authorization: `Bearer ${auth.user.token}`
        }
      });
      
      // Validate and normalize response data
      if (!response.data) return [];
      return Array.isArray(response.data) ? response.data : [response.data];
    } catch (err) {
      const message = err.response?.data?.message || err.message || err.toString();
      return rejectWithValue(message);
    }
  }
);

// Fetch File Analytics Action
export const fetchFileAnalytics = createAsyncThunk(
  'excel/fetchFileAnalytics',
  async (fileId, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const response = await api.get(`/excel/analytics/${fileId}`, {
        headers: {
          Authorization: `Bearer ${auth.user.token}`
        }
      });
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || err.toString();
      return rejectWithValue(message);
    }
  }
);

const excelSlice = createSlice({
  name: 'excel',
  initialState: {
    userFiles: [],
    currentReport: null,
    isLoading: false,
    error: null,
    uploadMessage: null,
    lastUpdated: null
  },
  reducers: {
    clearExcelError: (state) => {
      state.error = null;
    },
    clearUploadMessage: (state) => {
      state.uploadMessage = null;
    },
    resetExcelState: (state) => {
      state.userFiles = [];
      state.currentReport = null;
      state.error = null;
      state.uploadMessage = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Upload File Cases
      .addCase(uploadFile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.uploadMessage = 'Uploading and analyzing file...';
      })
      .addCase(uploadFile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.uploadMessage = action.payload.message || 'File uploaded successfully';
        state.userFiles = [action.payload.file, ...state.userFiles];
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(uploadFile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.uploadMessage = 'Upload failed';
      })
      
      // Fetch User Files Cases
      .addCase(fetchUserFiles.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserFiles.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userFiles = action.payload;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchUserFiles.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.userFiles = [];
      })
      
      // Fetch File Analytics Cases
      .addCase(fetchFileAnalytics.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.currentReport = null;
      })
      .addCase(fetchFileAnalytics.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentReport = action.payload;
      })
      .addCase(fetchFileAnalytics.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.currentReport = null;
      });
  }
});

export const { 
  clearExcelError, 
  clearUploadMessage,
  resetExcelState 
} = excelSlice.actions;

export default excelSlice.reducer;