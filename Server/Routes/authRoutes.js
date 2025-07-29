const express = require('express');
const route = express.Router();
const {register, login, getMe} = require('../Controllers/authController')
const {protect} = require('../Middleware/authMiddleware');

route.post('/register',register)
route.post('/login',login);

route.get('/getMe', protect, getMe);

module.exports=route;