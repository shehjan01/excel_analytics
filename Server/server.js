const express=require('express');
const dotenv=require('dotenv');
const connectDb=require('./Config/db');
const cors=require('cors');
const path=require('path');

dotenv.config();

connectDb();

const app=express();

app.use(express.json());
app.use(cors());

const adminRoutes=require('./Routes/adminRoutes');
const authRoutes=require('./Routes/authRoutes');
const excelRoutes=require('./Routes/excelRoutes');

app.use('/api/auth',authRoutes);
app.use('/api/users',adminRoutes);
app.use('/api/excel',excelRoutes);

app.use('/uploads',express.static(path.join(__dirname,'uploads')));

app.get('/',(req,res)=>{
    res.send('Api is Running...')
});



app.use((err, req, res, next) => {
    console.error(err.stack); 
    res.status(err.statusCode || 500).json({
        message: err.message || 'Something went wrong on the server.',
        stack: process.env.NODE_ENV === 'production' ? null : err.stack, 
    });
});

const Port=process.env.PORT || 5000;

app.listen(Port,()=>{
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${Port}`);
});