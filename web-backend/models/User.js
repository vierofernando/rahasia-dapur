import mongoose from 'mongoose'

export default mongoose.model(
  'User',
  new mongoose.Schema(
    {
      email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
      },
      name: { type: String, required: true, trim: true },
      passwordHash: { type: String, required: true },
      bio: { type: String, trim: true, default: '' },
      image: { type: String, trim: true, default: '' }
    },
    { timestamps: true }
  )
)
