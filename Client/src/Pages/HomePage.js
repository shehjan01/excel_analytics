import React from 'react';
import { Link } from 'react-router-dom';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import LoginIcon from '@mui/icons-material/Login';

const HomePage = () => {
  return (
    <>
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-2xl overflow-hidden border shadow-xl bg-white/90 backdrop-blur-md rounded-3xl border-white/20">
        <div className="p-8 text-center md:p-12">
          {/* Icon with gradient circle - LARGER SIZE */}
          <div className="flex items-center justify-center w-32 h-32 mx-auto mb-6 rounded-full shadow-lg bg-gradient-to-br from-blue-600 to-blue-400">
            <AnalyticsIcon className="text-6xl text-white" style={{ fontSize: '5rem' }} />
        </div>
          
          {/* Heading */}
          <h1 className="mb-4 text-3xl font-bold text-gray-800 md:text-4xl">
            Welcome to <span className="text-transparent bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text">Excel Analytics Pro</span>
          </h1>
          
          {/* Subheading */}
          <p className="max-w-lg mx-auto mb-8 text-lg text-gray-600">
            Transform your Excel data into powerful insights with our intuitive analytics platform.
          </p>
          
          {/* Buttons */}
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/register"
              className="flex items-center justify-center gap-2 px-6 py-3 font-medium text-white transition-all duration-300 rounded-lg shadow-md bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 hover:shadow-lg"
            >
              <AnalyticsIcon className="text-xl" /> {/* Slightly larger button icon */}
              Get Started
            </Link>
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 px-6 py-3 font-medium text-blue-600 transition-all duration-300 border-2 border-blue-600 rounded-lg hover:bg-blue-50"
            >
              <LoginIcon className="text-xl" /> {/* Slightly larger button icon */}
              Login
            </Link>
          </div>
          
          <p className="mt-8 text-sm text-gray-500">
            No credit card required • Start analyzing in minutes
          </p>
          <footer className="w-full mt-10 text-sm text-center text-gray-500">
        &copy; {new Date().getFullYear()} Excel AI Insights. All rights reserved.
      </footer>
        </div>
      </div>
    </div>
    
      </>
  );
};

export default HomePage;