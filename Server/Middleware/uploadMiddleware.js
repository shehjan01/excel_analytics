const multer=require('multer');
const path=require('path');
const fs=require('fs');

const uploadDir=path.join(__dirname,'../Uploads');

if(!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir); 
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter=(req,file,cb)=>{
    if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || // .xlsx
        file.mimetype === 'application/vnd.ms-excel') { // .xls
        cb(null, true); 
    } else {
        cb(new Error('Only .xlsx or .xls files are allowed!'), false); 
    }
}

const upload=multer({
    storage:storage,
    fileFilter:fileFilter,
    limits:{fieldSize:1024*1024*10}
});

module.exports=upload;