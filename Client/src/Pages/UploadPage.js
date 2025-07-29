import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uploadFile, clearUploadMessage, clearExcelError } from '../Features/Excel/ExcelSlice';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import AlertMessage from '../Components/AlertMessage';
import Header from '../Components/Header';

function UploadPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const dispatch = useDispatch();
  const { isLoading, error, uploadMessage } = useSelector((state) => state.excel);

  useEffect(() => {
    
    dispatch(clearUploadMessage());
    dispatch(clearExcelError());
  }, [dispatch]);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    dispatch(clearUploadMessage());
    dispatch(clearExcelError());
  };

  const handleUpload = () => {
    if (!selectedFile) {
      dispatch(clearExcelError('Please select an Excel file to upload.'));
      return;
    }
    const formData = new FormData();
    formData.append('excelFile', selectedFile);
    dispatch(uploadFile(formData));
  };

  return (
    <div className="flex flex-col items-center min-h-screen px-4 py-10 bg-gradient-to-br from-indigo-50 to-purple-100 sm:px-6 lg:px-8">
      <Header />

      <main className="flex items-center justify-center flex-grow w-full">
        <div className="w-full max-w-2xl p-8 mx-auto transition-all duration-300 transform border border-gray-100 shadow-2xl bg-white/95 backdrop-blur-lg rounded-3xl sm:p-10 hover:shadow-3xl">
          <h1 className="flex flex-col items-center justify-center gap-3 mb-8 text-4xl font-extrabold text-center text-gray-900 sm:flex-row">
            <UploadFileIcon style={{ fontSize: 42 }} className="text-indigo-600" />
            <span>Upload for AI Analysis</span>
          </h1>


          {(error || uploadMessage) && (
            <div className="mb-6">
              <AlertMessage
                type={error ? 'error' : 'success'} 
                message={error || uploadMessage}
              />
            </div>
          )}

          
          <div className="mb-8">
            <input
              type="file"
              accept=".xlsx, .xls"
              id="excel-upload"
              onChange={handleFileChange}
              className="hidden"
            />
            <label htmlFor="excel-upload" className="block">
              <div className="w-full px-6 py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-700 bg-white cursor-pointer hover:bg-indigo-50 hover:border-indigo-400 transition-all duration-200 ease-in-out flex flex-col items-center justify-center min-h-[120px] text-center">
                {selectedFile ? (
                  <>
                    <p className="max-w-full text-lg font-semibold text-indigo-700 break-words">{selectedFile.name}</p>
                    <p className="mt-1 text-sm text-gray-500">File selected. Ready to upload!</p>
                  </>
                ) : (
                  <>
                    <UploadFileIcon className="mb-2 text-gray-400" style={{ fontSize: 48 }} />
                    <p className="text-lg font-medium">Drag & Drop or <span className="font-bold text-indigo-600">Click to Browse</span></p>
                    <p className="mt-1 text-sm text-gray-500">Supports .xlsx, .xls files</p>
                  </>
                )}
              </div>
            </label>
          </div>

          
          <button
            onClick={handleUpload}
            disabled={!selectedFile || isLoading}
            className={`w-full py-4 rounded-2xl text-white text-xl font-bold transition-all duration-300 ease-in-out transform hover:scale-105
              ${
                !selectedFile || isLoading
                  ? 'bg-gradient-to-r from-gray-400 to-gray-500 cursor-not-allowed shadow-inner'
                  : 'bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 shadow-lg'
              }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
            ) : 'Upload & Get Insights'}
          </button>

          
          {isLoading && (
            <div className="w-full h-2.5 mt-6 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 animate-progress-bar" style={{ width: '100%' }}></div>
            </div>
          )}
        </div>
      </main>

      <footer className="w-full mt-10 text-sm text-center text-gray-500">
        &copy; {new Date().getFullYear()} Excel AI Insights. All rights reserved.
      </footer>
    </div>
  );
}

export default UploadPage;