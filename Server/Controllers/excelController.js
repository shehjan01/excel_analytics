const asynchandler = require('express-async-handler');
const ExcelFile = require('../Models/ExcelFile');
const { parseExcelFile, getAIAnalysis } = require('../Services/Aianalytics');
const AnalyticsReport = require('../Models/analyticsReports');
const fs = require('fs/promises');
const path = require('path');

const uploadExcel = asynchandler(async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
        const { originalname, path: tempPath, size } = req.file;
        const userId = req.user._id;

        // Create permanent file path
        const uploadDir = path.join(__dirname, '../uploads');
        await fs.mkdir(uploadDir, { recursive: true });
        const newPath = path.join(uploadDir, `${Date.now()}-${originalname}`);
        await fs.rename(tempPath, newPath);

        // Create database record
        const excelFile = await ExcelFile.create({
            userId,
            fileName: originalname,
            filePath: newPath,
            fileSize: size,
            status: 'uploaded'
        });

        // Respond immediately
        res.status(202).json({
            message: 'File uploaded. Analysis started.',
            fileId: excelFile._id
        });

        // Process in background
        processAnalysis(excelFile._id, newPath, userId);

    } catch (error) {
        console.error('Upload Error:', error);
        res.status(500).json({ 
            error: 'Upload failed',
            details: error.message 
        });
    }
});

const processAnalysis = async (fileId, filePath, userId) => {
    try {
        const excelFile = await ExcelFile.findByIdAndUpdate(
            fileId,
            { status: 'processing' },
            { new: true }
        );

        const excelData = await parseExcelFile(filePath);
        const analysis = await getAIAnalysis(excelData);

        const report = await AnalyticsReport.create({
            userId,
            fileId,
            ...analysis,
            reportContent: excelData 
        });

        await ExcelFile.findByIdAndUpdate(fileId, {
            status: 'analyzed',
            analyticsReport: report._id
        });

    } catch (error) {
        console.error('Analysis Error:', error);
        await ExcelFile.findByIdAndUpdate(fileId, {
            status: 'error',
            error: error.message
        });
    }
};

const getFileAnalytics = asynchandler(async (req, res) => {
    try {
        const { fileId } = req.params;
        const userId = req.user._id;

        const file = await ExcelFile.findOne({ _id: fileId, userId });
        if (!file) {
            return res.status(404).json({ error: 'File not found' });
        }

        switch (file.status) {
            case 'analyzed':
                const report = await AnalyticsReport.findOne({ fileId });
                if (!report) {
                    return res.status(404).json({ error: 'Report not generated' });
                }
                return res.json(report);
            
            case 'error':
                return res.status(400).json({ 
                    error: 'Analysis failed',
                    details: file.error || 'Unknown error during processing'
                });
            
            default:
                return res.status(202).json({
                    status: file.status,
                    message: 'Analysis in progress'
                });
        }

    } catch (error) {
        console.error('Fetch Error:', error);
        res.status(500).json({ 
            error: 'Server error',
            details: error.message 
        });
    }
});

const getUsersExcelFiles = asynchandler(async (req, res) => {
    try {
        const userId = req.user._id;
        const files = await ExcelFile.find({ userId }).sort({ uploadDate: -1 });
        res.status(201).json({ message: 'Here Its Your Files', data: files });
    } catch (err) {
        res.status(400).json({ message: 'There Will Be Some Error While Fetching', error: err });
    }
});


module.exports = {
    uploadExcel,
    getFileAnalytics,
    getUsersExcelFiles
};

