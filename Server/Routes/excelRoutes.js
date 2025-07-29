const express = require('express');
const router = express.Router();
const { uploadExcel, getUsersExcelFiles, getFileAnalytics } = require('../Controllers/excelController');
const upload = require('../Middleware/uploadMiddleware');
const { protect } = require('../Middleware/authMiddleware');

router.post('/upload', protect, upload.single('excelFile'), uploadExcel);
router.get('/my-files', protect, getUsersExcelFiles);
router.get('/analytics/:fileId', protect, getFileAnalytics);

module.exports = router;