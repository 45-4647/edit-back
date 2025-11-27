import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  videoUrl: { type: String, required: true },
  thumbnail: { type: String },
  category: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
