import { Router } from 'express';
import mongoose from 'mongoose';
import Flat from '../models/Flat.js';
import { INITIAL_FLATS } from '../seed/flatsData.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const dbReady = () => mongoose.connection.readyState === 1;

router.get('/', async (_req, res) => {
  if (!dbReady()) return res.json(INITIAL_FLATS);
  const flats = await Flat.find().sort({ wing: 1, floor: 1, position: 1 }).lean();
  return res.json(flats.length ? flats : INITIAL_FLATS);
});

router.get('/:number', async (req, res) => {
  const num = req.params.number.toUpperCase();
  if (!dbReady()) {
    const found = INITIAL_FLATS.find((f) => f.number === num);
    return found ? res.json(found) : res.status(404).json({ error: 'Flat not found' });
  }
  const flat = await Flat.findOne({ number: num }).lean();
  return flat ? res.json(flat) : res.status(404).json({ error: 'Flat not found' });
});

router.patch('/:number', requireAdmin, async (req, res) => {
  if (!dbReady()) return res.status(503).json({ error: 'Database unavailable' });
  const { areaSqft, price, status } = req.body;
  const update = {};
  if (areaSqft !== undefined) update.areaSqft = areaSqft === null ? null : Number(areaSqft);
  if (price !== undefined) update.price = price === null ? null : Number(price);
  if (status !== undefined) update.status = status;
  const flat = await Flat.findOneAndUpdate(
    { number: req.params.number.toUpperCase() },
    { $set: update },
    { new: true, runValidators: true }
  ).lean();
  return flat ? res.json(flat) : res.status(404).json({ error: 'Flat not found' });
});

export default router;
