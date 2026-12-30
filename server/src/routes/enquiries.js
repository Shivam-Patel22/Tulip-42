import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import Enquiry from '../models/Enquiry.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const enquiryLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });

router.post('/', enquiryLimiter, async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const phone = String(req.body?.phone || '').trim();
  const flatNumber = String(req.body?.flatNumber || '').trim().toUpperCase();
  if (!name || phone.length < 8 || !flatNumber) {
    return res.status(400).json({ error: 'Valid name, phone, and flatNumber required' });
  }
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: 'Database unavailable' });
  }
  const enquiry = await Enquiry.create({ name, phone, flatNumber });
  return res.status(201).json(enquiry);
});

router.get('/', requireAdmin, async (_req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: 'Database unavailable' });
  }
  const list = await Enquiry.find().sort({ createdAt: -1 }).lean();
  return res.json(list);
});

export default router;
