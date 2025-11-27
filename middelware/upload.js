import multer from 'multer';

// Store file in memory to send directly to Cloudinary
const storage = multer.memoryStorage();
const upload = multer({ storage });

export default upload;
