import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import flatsRouter from './routes/flats.js';
import enquiriesRouter from './routes/enquiries.js';
import authRouter from './routes/auth.js';
import Flat from './models/Flat.js';
import { INITIAL_FLATS } from './seed/flatsData.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, dbConnected: mongoose.connection.readyState === 1 });
});

app.use('/api/flats', flatsRouter);
app.use('/api/enquiries', enquiriesRouter);
app.use('/api/auth', authRouter);

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
      const count = await Flat.countDocuments();
      if (count === 0) await Flat.insertMany(INITIAL_FLATS);
      console.log('MongoDB connected');
    } catch (err) {
      // ponytail: fallback to static INITIAL_FLATS when MongoDB isn't running locally
      console.warn('MongoDB unavailable, serving static flat catalog:', err.message);
    }
  }
  app.listen(PORT, () => console.log(`Tulip 42 API listening on :${PORT}`));
}

start();
