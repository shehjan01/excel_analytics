import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'; 

import GroupIcon from '@mui/icons-material/Group';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

function AdminDashboardPage() {
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, 
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12, 
      },
    },
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-6 font-sans bg-gradient-to-br from-blue-50 to-purple-50 sm:p-8 lg:p-10">
      <motion.div
        className="max-w-3xl p-8 mx-auto text-center bg-white border border-gray-100 shadow-xl rounded-2xl sm:p-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants} 
      >
        <motion.h1
          className="flex items-center justify-center mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl"
          variants={itemVariants} 
        >
          
          <AdminPanelSettingsIcon className="w-12 h-12 mr-3 text-indigo-600" /> Admin Dashboard
        </motion.h1>

        <motion.p
          className="mb-10 text-lg leading-relaxed text-gray-700"
          variants={itemVariants} // Apply item variants
        >
          Welcome to the administration panel. Here you can manage users and oversee system-wide analytics.
        </motion.p>

        <motion.div
          className="flex flex-col justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-6"
          variants={containerVariants} // Apply container variants to the links div for staggering
        >
          <motion.div variants={itemVariants}> 
            <Link
              to="/admin/users"
              className="flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 transform shadow-lg bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 rounded-xl hover:shadow-xl hover:-translate-y-1 group"
            >
          
              <GroupIcon className="mr-3 text-white transition-transform duration-300 w-7 h-7 group-hover:scale-110" />
              User Management
            </Link>
          </motion.div>
          <motion.div variants={itemVariants}> 
            <Link
              to="/admin/reports"
              className="flex items-center justify-center px-8 py-4 text-lg font-bold text-purple-700 transition-all duration-300 transform bg-white border-2 border-purple-500 shadow-md rounded-xl hover:shadow-lg hover:-translate-y-1 group hover:bg-purple-50"
            >
              
              <AnalyticsIcon className="mr-3 text-purple-700 transition-transform duration-300 w-7 h-7 group-hover:scale-110" />
              System-wide Analytics
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
      <footer className="w-full mt-10 text-sm text-center text-gray-500">
        &copy; {new Date().getFullYear()} Excel AI Insights. All rights reserved.
      </footer>
    </div>
  );
}

export default AdminDashboardPage;