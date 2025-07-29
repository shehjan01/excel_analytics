import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../Features/Auth/AuthSlice';
import Dashboard from '@mui/icons-material/Dashboard';
import Login from '@mui/icons-material/Login';
import AppRegistration from '@mui/icons-material/AppRegistration';
import UploadFile from '@mui/icons-material/UploadFile';
import AdminPanelSettings from '@mui/icons-material/AdminPanelSettings';
import Logout from '@mui/icons-material/Logout';
import Insights from '@mui/icons-material/Insights';

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 px-6 py-3 border-b border-gray-700 bg-gray-900/90 backdrop-blur-sm">
      <div className="flex items-center justify-between mx-auto max-w-7xl">
        {/* Logo */}
        <Link 
          to="/" 
          className="text-xl font-bold tracking-wide text-white transition-colors hover:text-blue-400"
        >
          <span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text">
            Excel Analytics Pro
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-4">
          {!isAuthenticated ? (
            <>
              <Link 
                to="/login" 
                className="flex items-center px-3 py-2 space-x-1 text-gray-300 transition-colors rounded-md hover:text-white hover:bg-gray-800"
              >
                <Login className="text-lg" />
                <span>Login</span>
              </Link>
              <Link 
                to="/register" 
                className="flex items-center px-3 py-2 space-x-1 text-gray-300 transition-colors rounded-md hover:text-white hover:bg-gray-800"
              >
                <AppRegistration className="text-lg" />
                <span>Register</span>
              </Link>
            </>
          ) : (
            <>
              <Link 
                to="/dashboard" 
                className="flex items-center px-3 py-2 space-x-1 text-gray-300 transition-colors rounded-md hover:text-white hover:bg-gray-800"
              >
                <Dashboard className="text-lg" />
                <span>Dashboard</span>
              </Link>
              <Link 
                to="/upload" 
                className="flex items-center px-3 py-2 space-x-1 text-gray-300 transition-colors rounded-md hover:text-white hover:bg-gray-800"
              >
                <UploadFile className="text-lg" />
                <span>Upload</span>
              </Link>
              <Link 
                to="/manual-chart" 
                className="flex items-center px-3 py-2 space-x-1 text-gray-300 transition-colors rounded-md hover:text-white hover:bg-gray-800"
              >
                <Insights className="text-lg" />
                <span>Charts</span>
              </Link>

              {user?.role === 'admin' && (
                <Link 
                  to="/admin" 
                  className="flex items-center px-3 py-2 space-x-1 text-gray-300 transition-colors rounded-md hover:text-white hover:bg-gray-800"
                >
                  <AdminPanelSettings className="text-lg" />
                  <span>Admin</span>
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="flex items-center px-3 py-2 space-x-1 text-gray-300 transition-colors rounded-md hover:text-white hover:bg-gray-800 group"
                title={`Logout (${user?.username || 'User'})`}
              >
                <Logout className="text-lg group-hover:text-red-400" />
                <span className="group-hover:text-red-400">Logout</span>
              </button>

              <div className="flex items-center justify-center w-8 h-8 ml-2 font-medium text-white bg-gray-700 rounded-full">
                {user?.username?.[0]?.toUpperCase() || 'U'}
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;