import React from 'react';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <header className="w-full px-4 py-5 mb-12 border-b shadow-xl bg-white/95 backdrop-blur-lg rounded-b-3xl border-indigo-50 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mx-auto max-w-7xl">
        <motion.a
          href="/"
          className="flex items-center text-2xl font-extrabold text-transparent cursor-pointer bg-clip-text bg-gradient-to-r from-blue-600 to-purple-700 sm:text-3xl lg:text-4xl
                     hover:scale-[1.02] hover:drop-shadow-md transition-all duration-300 ease-in-out"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <InsertChartIcon className="w-10 h-10 mr-3 text-blue-500 sm:w-11 sm:h-11 lg:w-12 lg:h-12" />
          Excel AI Insights
        </motion.a>

      </div>
    </header>
  );
};

export default Header;