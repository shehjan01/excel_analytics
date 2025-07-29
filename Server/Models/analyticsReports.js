const mongoose = require('mongoose');

const analyticsReportSchema = mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        fileId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'ExcelFile',
            unique: true, 
        },
        reportDate: {
            type: Date,
            default: Date.now,
        },
        summary: { 
            type: String,
            default: 'No summary provided by AI.'
        },
        insights: {
            type: [String], 
            default: [],
        },
        recommendations: { 
            type: [String],
            default: [],
        },
        reportContent: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },
        chartData: {
            type: mongoose.Schema.Types.Mixed, 
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

const AnalyticsReport = mongoose.model('AnalyticsReport', analyticsReportSchema);

module.exports = AnalyticsReport;