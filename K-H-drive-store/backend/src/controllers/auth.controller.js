import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const safeUser = user => ({ id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role });

export async function register(req, res) {
  const { name, email, password, phone = '' } = req.body;
  if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ success:false, message:'Name, email and password are required' });
  if (password.length < 8) return res.status(400).json({ success:false, message:'Password must be at least 8 characters' });
  const normalized = email.toLowerCase().trim();
  if (await User.findOne({ email: normalized })) return res.status(409).json({ success:false, message:'Email already registered' });
  const user = await User.create({ name:name.trim(), email:normalized, phone, password:await bcrypt.hash(password, 12) });
  res.status(201).json({ success:true, token:tokenFor(user._id), user:safeUser(user) });
}
export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email:email?.toLowerCase().trim() }).select('+password');
  if (!user || !password || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success:false, message:'Incorrect email or password' });
  res.json({ success:true, token:tokenFor(user._id), user:safeUser(user) });
}
export async function me(req, res) { res.json({ success:true, user:safeUser(req.user) }); }
