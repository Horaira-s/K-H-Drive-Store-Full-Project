import Product from '../models/Product.js';
import Order from '../models/Order.js';
const slugify = s => s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
export async function adminProducts(req,res) {
  const products = await Product.find().sort({createdAt:-1});
  res.json({success:true,products});
}
export async function createProduct(req,res) {
  const body = req.body;
  if (!body.name || !body.category || !Number.isFinite(Number(body.price))) return res.status(400).json({success:false,message:'Name, category and valid price are required'});
  const slug = `${slugify(body.name)}-${Date.now().toString().slice(-6)}`;
  const product = await Product.create({...body,slug});
  res.status(201).json({success:true,product});
}
export async function updateProduct(req,res) {
  const product = await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
  if (!product) return res.status(404).json({success:false,message:'Product not found'});
  res.json({success:true,product});
}
export async function deleteProduct(req,res) {
  const product = await Product.findByIdAndUpdate(req.params.id,{isActive:false},{new:true});
  if (!product) return res.status(404).json({success:false,message:'Product not found'});
  res.json({success:true,message:'Product archived'});
}
export async function adminOrders(req,res) {
  const orders = await Order.find().populate('user','name email').sort({createdAt:-1});
  res.json({success:true,orders});
}
export async function updateOrder(req,res) {
  const allowed = ['placed','processing','shipped','delivered','cancelled'];
  if (!allowed.includes(req.body.orderStatus)) return res.status(400).json({success:false,message:'Invalid order status'});
  const order = await Order.findByIdAndUpdate(req.params.id,{orderStatus:req.body.orderStatus},{new:true});
  if (!order) return res.status(404).json({success:false,message:'Order not found'});
  res.json({success:true,order});
}
