// server/controllers/adminController.js
const asyncHandler = require('express-async-handler');
const User = require('../Models/User');
const ExcelFile = require('../Models/ExcelFile');
const AnalyticsReport = require('../Models/analyticsReports');
const path = require('path');
const fs = require('fs').promises; 

const getAllUsers = asyncHandler(async (req, res) => {
    const users = await User.find({}); 
    res.status(200).json(users);
});


const updateUserRole = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
        res.status(400);
        throw new Error('Invalid role specified. Role must be "user" or "admin".');
    }

    const user = await User.findById(id);

    if (user) {
        user.role = role; 
        await user.save();
        res.status(200).json({ message: `User ${user.username} role updated to ${role}.`, user });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});


const deleteUser = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const user = await User.findById(id);

    if (user) {

        const userExcelFiles = await ExcelFile.find({ userId: id });

        await AnalyticsReport.deleteMany({ userId: id });

        for (const file of userExcelFiles) {
            try {
                await fs.unlink(file.filePath); 
            } catch (error) {
                console.warn(`Could not delete file from disk: ${file.filePath}, error: ${error.message}`);
            }
            await ExcelFile.findByIdAndDelete(file._id); 
        }

        await User.findByIdAndDelete(id); 
        res.status(200).json({ message: `User ${user.userName} and all associated data deleted successfully.` });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});


const getAllAnalyticsReports = asyncHandler(async (req, res) => {
    const reports = await AnalyticsReport.find({})
        .populate('userId', 'username email') 
        .populate('fileId', 'fileName uploadDate status') 
        .sort({ reportDate: -1 }); 

    res.status(200).json(reports);
});

const getUserById=asyncHandler(async(req,res)=>{
    try{    
        const {id} = req.params;
        const user = await User.findById(id);

        if(!user){
            return res.status(400).json({message:'There Will Be No User From This Id'});
        }
        return res.status(201).json({message:'User Found',user:user});
    }catch(err){    
        return res.status(400).json(err);
    }
});

const getUserByName=asyncHandler(async(req,res)=>{
    try{    
        const {userName} = req.body;
        const user = await User.find({userName});

        if(!user){
            return res.status(400).json({message:'There Will Be No User From This Name'});
        }
        if(!req.user.userName){
            return res.status(400).json({message:'There Will Be No User From This Name'});
        }
        return res.status(201).json({message:'User Found',user:user});
    }catch(err){    
        return res.status(400).json(err);
    }
});

module.exports = {
    getAllUsers,
    getUserById,
    getUserByName,
    updateUserRole,
    deleteUser,
    getAllAnalyticsReports,
};