const express = require('express');
const router = express.Router();
const {protect,admin} = require('../Middleware/authMiddleware');
const { getAllUsers, getUserById, getUserByName, updateUserRole, getAllAnalyticsReports, deleteUser } = require('../Controllers/adminController');

router.get('/getAllUsers',protect,admin,getAllUsers);
router.get('/getUserById/:id' ,protect,admin, getUserById);
router.get('/getUserByName' ,protect,admin, getUserByName);
router.get('/reports',protect,admin , getAllAnalyticsReports);

router.put('/users/:id/role',protect,admin,updateUserRole);

router.delete('/user/:id',protect,admin ,deleteUser);

module.exports=router;