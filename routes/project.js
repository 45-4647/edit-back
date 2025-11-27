import express from 'express';
import upload from '../middelware/upload.js';
import cloudinary from '../utils/cloudinery.js';
import Project from '../models/project.js';
import streamifier from 'streamifier';

const router = express.Router();

// Upload video and create project


router.post('/add', upload.single('video'), async (req, res) => {
  console.log(process.env.CLOUDINARY_API_KEY );

  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No video uploaded' });
    }
    

    const result= await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'video',
          folder: 'projects',
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });

    const { title, description, category, thumbnail } = req.body;

    const project = await Project.create({
      title,
      description,
      category,
      thumbnail,
      videoUrl: result.secure_url,
    });

    res.status(201).json(project);

  } catch (err) {
    console.error('Upload failed:', err);
    res.status(500).json({ message: 'Upload failed' });
  }
});


// router.post('/add', upload.single('video'), async (req, res) => {
//   try {

//     console.log('req.body:', req.body);
//     console.log('req.file:', req.file);
//     console.log('req.file:',process.env.CLOUDINARY_SECRET_KEY );
//     if (!req.file) return res.status(400).json({ message: 'No video uploaded' });

//     // Upload to Cloudinary
//     const result = await new Promise<any>((resolve, reject) => {
//       cloudinary.uploader.upload_stream(
//         { resource_type: 'video', folder: 'projects' },
//         (error, result) => {
//           if (error) reject(error);
//           else resolve(result);
//         }
//       ).end(req.file.buffer);
//     });

//     const { title, description, category, thumbnail } = req.body;


//     console.log(result)
//     const project = await Project.create({
//       title,
//       description,
//       category,
//       thumbnail,
//       videoUrl: result.secure_url,
//     });

//     res.status(201).json(project);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

router.get('/', async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
})
export default router;
