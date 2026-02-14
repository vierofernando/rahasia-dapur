import mongoose from 'mongoose'

export default mongoose.model(
  'Tutorial',
  new mongoose.Schema(
    {
      name: { type: String, required: true, trim: true },
      description: { type: String, trim: true, default: '' },
      media: { type: String, trim: true, default: '' },
      ingredients: { type: [String], required: true, trim: true },
      steps: { type: [String], required: true, trim: true },
      views: { type: Number, default: 0 },
      owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      }
    },
    { timestamps: true }
  )
)
