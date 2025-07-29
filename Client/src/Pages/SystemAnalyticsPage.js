// client/src/pages/SystemWideAnalyticsPage.js
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllReports, clearAdminError } from '../Features/Admin/AdminSlice';

// MUI Icons
import AnalyticsIcon from '@mui/icons-material/Analytics';
import DescriptionIcon from '@mui/icons-material/Description';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DateRangeIcon from '@mui/icons-material/DateRange';
import CategoryIcon from '@mui/icons-material/Category';
import SearchIcon from '@mui/icons-material/Search';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

import { motion } from 'framer-motion';

import AlertMessage from '../Components/AlertMessage';

function SystemWideAnalyticsPage() {
  const dispatch = useDispatch();
  const { allReports, isLoading, error } = useSelector((state) => state.admin);

  const [searchTerm, setSearchTerm] = useState('');
  const [reportTypeFilter, setReportTypeFilter] = useState('all');
  const [expandedReportId, setExpandedReportId] = useState(null); // Tracks which report's accordion is open

  useEffect(() => {
    dispatch(fetchAllReports());
    return () => {
      dispatch(clearAdminError());
    };
  }, [dispatch]);

  const handleAccordionToggle = (reportId) => {
    setExpandedReportId(expandedReportId === reportId ? null : reportId);
  };

  const getReportChipClasses = (type) => {
    switch (type?.toLowerCase()) {
      case 'security':
        return 'bg-red-100 text-red-700';
      case 'performance':
        return 'bg-green-100 text-green-700';
      case 'usage':
        return 'bg-blue-100 text-blue-700';
      case 'financial':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const uniqueReportTypes = [...new Set(allReports.map(report => report.type))].filter(Boolean); // Filter out undefined/null types

  const filteredReports = allReports.filter(
    (report) =>
      (report.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
       report.description?.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (reportTypeFilter === 'all' || report.type?.toLowerCase() === reportTypeFilter.toLowerCase())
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

  return (
    <div className="min-h-screen p-4 font-sans sm:p-6 md:p-10 bg-gradient-to-br from-purple-50 to-pink-100">
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        <h1 className="flex items-center justify-center mb-8 text-3xl font-extrabold text-gray-900 md:text-4xl sm:justify-start">
          <AnalyticsIcon className="w-10 h-10 mr-3 text-purple-700 md:w-12 md:h-12" /> System-wide Analytics
        </h1>

        <AlertMessage type="error" message={error} />

        {/* Search and Filter Section */}
        <div className="p-4 mb-8 bg-white shadow-lg md:p-6 rounded-2xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Search Input */}
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search Reports by Title or Description"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-2 pl-10 pr-4 transition duration-200 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
              <SearchIcon className="absolute w-5 h-5 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
            </div>

            {/* Report Type Filter Select */}
            <div className="relative w-full">
              <select
                value={reportTypeFilter}
                onChange={(e) => setReportTypeFilter(e.target.value)}
                className="w-full px-4 py-2 transition duration-200 border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="all">All Types</option>
                {uniqueReportTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 pointer-events-none">
                <svg className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 6.757 7.586 5.343 9l4.95 4.95z"/></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Loading / No Reports Found / Report List */}
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-16 h-16 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white shadow-lg rounded-2xl">
            <InfoOutlinedIcon className="w-20 h-20 mb-3 text-gray-400" />
            <h3 className="mb-2 text-xl font-semibold text-gray-600">
              No reports found.
            </h3>
            {searchTerm || reportTypeFilter !== 'all' ? (
              <p className="text-gray-500">
                Adjust your search or filters to see results.
              </p>
            ) : (
              <p className="text-gray-500">
                No system-wide analytics reports are available yet.
              </p>
            )}
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-6">
            {filteredReports.map((report, index) => (
              <motion.li
                key={report._id || `report-${index}`}
                variants={itemVariants}
                className="overflow-hidden transition-shadow duration-300 shadow-md rounded-2xl hover:shadow-lg"
              >
                {/* Custom Accordion Header */}
                <button
                  onClick={() => handleAccordionToggle(report._id || `report-${index}`)}
                  className="flex items-center justify-between w-full p-6 text-left transition-colors duration-200 bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-2xl hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100"
                >
                  <div className="flex items-center flex-grow">
                    <DescriptionIcon className="mr-3 text-purple-700 w-7 h-7" />
                    <div className="flex-grow">
                      <h3 className="text-xl font-semibold text-gray-800 break-words">
                        {report.title || `Report ${index + 1}`}
                      </h3>
                      <p className="hidden text-sm text-gray-500 sm:block">
                        {report.description ? report.description.substring(0, 100) + (report.description.length > 100 ? '...' : '') : 'No description available.'}
                      </p>
                    </div>
                    <div className="flex flex-col items-end flex-shrink-0 ml-4">
                      {report.type && (
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getReportChipClasses(report.type)} mb-1 flex items-center`}>
                          <CategoryIcon className="w-3 h-3 mr-1" /> {report.type}
                        </span>
                      )}
                      {report.date && (
                        <span className="flex items-center px-3 py-1 text-xs font-semibold text-gray-700 bg-gray-100 rounded-full">
                          <DateRangeIcon className="w-3 h-3 mr-1" /> {new Date(report.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                      )}
                    </div>
                  </div>
                  <ExpandMoreIcon className={`w-6 h-6 ml-4 transition-transform duration-300 ${expandedReportId === (report._id || `report-${index}`) ? 'rotate-180' : ''}`} />
                </button>

                {/* Custom Accordion Content (conditionally rendered) */}
                {expandedReportId === (report._id || `report-${index}`) && (
                  <div className="p-6 bg-white rounded-b-2xl animate-fade-in-down">
                    <p className="mb-4 text-base text-gray-700">
                      {report.description || 'No detailed description available for this report.'}
                    </p>
                    {report.dataPoints && (
                      <div className="mt-4">
                        <h4 className="mb-2 text-lg font-semibold">
                          Key Metrics:
                        </h4>
                        <ul className="text-sm text-gray-600 list-disc list-inside">
                          {Object.entries(report.dataPoints).map(([key, value]) => (
                            <li key={key}>
                              <span className="font-medium">{key}:</span> {value}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {report.link && (
                      <a
                        href={report.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-2 mt-4 font-semibold text-white transition-colors duration-200 bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        View Full Report
                      </a>
                    )}
                  </div>
                )}
              </motion.li>
            ))}
          </ul>
        )}
      </motion.div>
      <footer className="w-full mt-10 text-sm text-center text-gray-500">
        &copy; {new Date().getFullYear()} Excel AI Insights. All rights reserved.
      </footer>
    </div>
  );
}

export default SystemWideAnalyticsPage;