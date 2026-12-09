import path from 'path';
import multer from 'multer';
//disk storage = we can upload images to the disk storage of our server
/*const storage = multer.diskStorage({
    destination:'uploads/',
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});*/

//memory storage = we can upload images to the memory storage of our server
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowed=['.jpeg', '.jpg', '.png', '.gif', '.pdf'];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) {
        cb(null, true);
    }else{
        cb(new Error("Invalid file type"),false);
    }
};

const upload = multer(
    {
        storage: storage,
        fileFilter: fileFilter,
        limits: {fileSize: 2 * 1024 * 1024} //2MB limit
    });

export default upload;