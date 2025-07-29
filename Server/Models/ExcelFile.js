const mongoose = require('mongoose');

const ExcelFileSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.ObjectId,
        required:true,
        ref:'User'
    },
    fileName:{
        type:String,
        required:true,
    },
    filePath:{
        type:String,
        required:true,
    },
    fileSize:{
        type:Number,
        required:true,
    },
    uploadDate:{
        type:Date,
        default:Date.now(),
    },
    status:{
        type: String,
        enum: ['uploaded', 'processing', 'analyzed', 'error'], // States of analysis
        default: 'uploaded',
    },
    analyticsReport: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'AnalyticsReport',
        default: null,
    },
},{timestamps:true}

);

const ExcelFile = mongoose.model('ExcelFile',ExcelFileSchema);

module.exports = ExcelFile;