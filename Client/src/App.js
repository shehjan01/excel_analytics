// client/src/App.js
import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMe } from './Features/Auth/AuthSlice';

import Navbar from './Components/Navbar';
import LoadingSpinner from './Components/LoadingSpinner';

import HomePage from './Pages/HomePage';
import LoginPage from './Pages/LoginPage';
import RegisterPage from './Pages/RegisterPage';
import UserDashboardPage from './Pages/UserDashBoard';
import UploadPage from './Pages/UploadPage';
import FileAnalyticsPage from './Pages/FileAnalyticsPage';
import ManualChartPage from './Pages/MannualChartPage';

import AdminDashboardPage from './Pages/AdminDashBoardPage';
import UserManagementPage from './Pages/UserManagementPage';
import SystemAnalyticsPage from './Pages/SystemAnalyticsPage';

function App() {
    const dispatch = useDispatch();
    const { user, isAuthenticated, isLoading } = useSelector((state) => state.auth);

    useEffect(() => {
        if (localStorage.getItem('user') && !user) {
            dispatch(fetchMe());
        }
    }, [dispatch, user]);

    const ProtectedRoute = ({ children, roles = [] }) => {
        if (isLoading) {
            return <LoadingSpinner />;
        }
        if (!isAuthenticated) {
            return <Navigate to="/login" replace />;
        }
        if (roles.length > 0 && (!user || !roles.includes(user.role))) {
            return <Navigate to="/dashboard" replace />;
        }
        return children;
    };

    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />} />
                <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" /> : <RegisterPage />} />

                <Route path="/dashboard" element={<ProtectedRoute><UserDashboardPage /></ProtectedRoute>} />
                <Route path="/upload" element={<ProtectedRoute><UploadPage /></ProtectedRoute>} />
                <Route path="/analytics/:fileId" element={<ProtectedRoute><FileAnalyticsPage /></ProtectedRoute>} />
                <Route path="/manual-chart" element={<ProtectedRoute><ManualChartPage /></ProtectedRoute>} />

                <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
                <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><UserManagementPage /></ProtectedRoute>} />
                <Route path="/admin/reports" element={<ProtectedRoute roles={['admin']}><SystemAnalyticsPage /></ProtectedRoute>} />

                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </>
    );
}

export default App;