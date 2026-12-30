import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    size: { type: String, required: true },
  },
  { _id: false }
);

const flatSchema = new mongoose.Schema(
  {
    number: { type: String, required: true, unique: true, trim: true },
    wing: { type: String, enum: ['A', 'B'], required: true },
    floor: { type: Number, min: 1, max: 7, required: true },
    position: { type: String, enum: ['01', '02', '03'], required: true },
    facing: { type: String, enum: ['East', 'West', 'North'], required: true },
    layout: { type: String, enum: ['L1', 'L2', 'L3'], required: true },
    rooms: [roomSchema],
    areaSqft: { type: Number, default: null },
    price: { type: Number, default: null },
    status: { type: String, enum: ['available', 'booked', 'hold', null], default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Flat', flatSchema);
