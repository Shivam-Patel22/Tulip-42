import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    flatNumber: { type: String, required: true, trim: true, maxlength: 10 },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model('Enquiry', enquirySchema);
