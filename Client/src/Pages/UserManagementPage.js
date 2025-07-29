// client/src/pages/UserManagementPage.js
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAllUsers,
  updateUserRole,
  deleteUser,
  clearAdminError,
  clearAdminMessage,
} from '../Features/Admin/AdminSlice';

// MUI Icons - Imported directly, will be styled with Tailwind
import GroupIcon from '@mui/icons-material/Group';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'; // For no users found

import { motion } from 'framer-motion'; // For subtle animations

// Assuming AlertMessage is a simple React component with Tailwind for styling
import AlertMessage from '../Components/AlertMessage';

function UserManagementPage() {
  const dispatch = useDispatch();
  const { users, isLoading, error, message } = useSelector((state) => state.admin);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    dispatch(fetchAllUsers());
    return () => {
      dispatch(clearAdminError());
      dispatch(clearAdminMessage());
    };
  }, [dispatch]);

  const handleRoleChange = (userId, newRole) => {
    dispatch(updateUserRole({ userId, role: newRole }));
  };

  const handleDeleteClick = (user) => {
    setUserToDelete(user);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = () => {
    if (userToDelete) {
      dispatch(deleteUser(userToDelete._id));
      setOpenDeleteDialog(false);
      setUserToDelete(null);
    }
  };

  const handleDeleteCancel = () => {
    setOpenDeleteDialog(false);
    setUserToDelete(null);
  };

  const filteredUsers = users.filter(
    (user) =>
      (user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (roleFilter === 'all' || user.role === roleFilter)
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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
        damping: 10,
      },
    },
  };

  // Helper for role chip colors
  const getRoleChipClasses = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-blue-600 text-white';
      case 'user':
        return 'bg-gray-200 text-gray-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen p-4 font-sans sm:p-6 md:p-10 bg-gradient-to-br from-blue-50 to-indigo-100">
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        <h1 className="flex items-center justify-center mb-8 text-3xl font-extrabold text-gray-900 md:text-4xl sm:justify-start">
          <GroupIcon className="w-10 h-10 mr-3 text-blue-700 md:w-12 md:h-12" /> User Management
        </h1>

        <AlertMessage type="error" message={error} />
        <AlertMessage type="success" message={message} />

        {/* Search and Filter Section */}
        <div className="p-4 mb-8 bg-white shadow-lg md:p-6 rounded-2xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Search Input */}
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search by Username or Email"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-2 pl-10 pr-4 transition duration-200 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <SearchIcon className="absolute w-5 h-5 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
            </div>

            {/* Role Filter Select */}
            <div className="relative w-full">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full px-4 py-2 transition duration-200 border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Roles</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 pointer-events-none">
                <svg className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 6.757 7.586 5.343 9l4.95 4.95z"/></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Loading / No Users Found / User List */}
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            {/* Simple Tailwind spinner */}
            <div className="w-16 h-16 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white shadow-lg rounded-2xl">
            <InfoOutlinedIcon className="w-20 h-20 mb-3 text-gray-400" />
            <h3 className="mb-2 text-xl font-semibold text-gray-600">
              No users found.
            </h3>
            {searchTerm || roleFilter !== 'all' ? (
              <p className="text-gray-500">
                Adjust your search or filters to see results.
              </p>
            ) : (
              <p className="text-gray-500">
                It seems there are no users registered in the system yet.
              </p>
            )}
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.map((user) => (
              <motion.li
                key={user._id}
                variants={itemVariants}
                className="flex flex-col justify-between p-5 transition-shadow duration-300 bg-white shadow-md rounded-2xl hover:shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {/* Simple Tailwind Avatar */}
                  <div className="flex items-center justify-center mr-3 text-2xl font-bold text-blue-700 bg-blue-100 rounded-full w-14 h-14">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 break-words">
                      {user.username}
                    </h3>
                    <p className="text-sm text-gray-500 break-words">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="flex items-center mb-1 text-sm text-gray-600">
                    Role:
                    <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold ${getRoleChipClasses(user.role)}`}>
                      {user.role}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Joined: {new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 mt-auto border-t border-gray-100">
                  {/* Custom Select for Role Change */}
                  <div className="relative inline-block w-full sm:w-auto">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user._id, e.target.value)}
                      className="block w-full py-2 pl-3 pr-8 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 pointer-events-none">
                      <svg className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 6.757 7.586 5.343 9l4.95 4.95z"/></svg>
                    </div>
                  </div>
                  {/* Custom Delete Button */}
                  <button
                    onClick={() => handleDeleteClick(user)}
                    className="p-2 text-red-600 transition-colors duration-200 bg-red-100 rounded-full hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <DeleteIcon className="w-5 h-5" />
                  </button>
                </div>
              </motion.li>
            ))}
          </ul>
        )}

        {/* Delete Confirmation Dialog (Custom Tailwind Modal) */}
        {openDeleteDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="w-full max-w-lg transition-all duration-300 transform scale-100 bg-white shadow-xl opacity-100 rounded-2xl">
              <div className="px-6 py-4 text-xl font-bold text-white bg-red-500 rounded-t-2xl">
                Confirm User Deletion
              </div>
              <div className="p-6 text-base text-gray-700">
                Are you sure you want to permanently delete user "
                <span className="font-semibold text-red-700">{userToDelete?.username}</span>"?
                This action is irreversible and will delete all their associated data, including files, messages, and analytics reports.
              </div>
              <div className="flex justify-end p-4 space-x-3 border-t border-gray-100">
                <button
                  onClick={handleDeleteCancel}
                  className="px-6 py-2 font-semibold text-gray-700 transition-colors duration-200 border border-gray-300 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="px-6 py-2 font-semibold text-white transition-colors duration-200 bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  Delete Permanently
                </button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
      <footer className="w-full mt-10 text-sm text-center text-gray-500">
        &copy; {new Date().getFullYear()} Excel AI Insights. All rights reserved.
      </footer>
    </div>
  );
}

export default UserManagementPage;