import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

export async function createOrder(req,res) {
  const { items, shippingAddress, paymentMethod } = req.body;
  if (!Array.isArray(items) || !items.length || items.length > 30) return res.status(400).json({success:false,message:'Cart is empty or invalid'});
  if (!shippingAddress?.fullName || !shippingAddress?.phone || !shippingAddress?.address || !shippingAddress?.city) return res.status(400).json({success:false,message:'Complete delivery details are required'});
  if (!['cod','sslcommerz'].includes(paymentMethod)) return res.status(400).json({success:false,message:'Unsupported payment method'});
  const ids = items.map(i => i.productId);
  if (ids.some(id => !mongoose.isValidObjectId(id))) return res.status(400).json({success:false,message:'Invalid product in cart'});
  const products = await Product.find({ _id:{$in:ids}, isActive:true });
  const byId = new Map(products.map(p => [String(p._id),p]));
  const orderItems = [];
  let subtotal = 0;
  for (const item of items) {
    const p = byId.get(String(item.productId));
    const qty = Number(item.quantity);
    if (!p || !Number.isInteger(qty) || qty < 1 || qty > 20) return res.status(400).json({success:false,message:'Invalid product or quantity'});
    if (p.stock < qty) return res.status(409).json({success:false,message:`Insufficient stock for ${p.name}`});
    const unitPrice = p.discountPrice ?? p.price;
    subtotal += unitPrice * qty;
    orderItems.push({ product:p._id, name:p.name, image:p.images[0] || '', quantity:qty, unitPrice });
  }
  const deliveryFee = subtotal >= 5000 ? 0 : 80;
  const order = await Order.create({
    user:req.user._id, items:orderItems, shippingAddress, subtotal, deliveryFee,
    total:subtotal+deliveryFee, paymentMethod,
    paymentStatus:paymentMethod === 'sslcommerz' ? 'pending' : 'unpaid'
  });
  // Reserve stock using conditional updates to avoid overselling.
  for (const item of orderItems) {
    const updated = await Product.findOneAndUpdate(
      { _id:item.product, stock:{$gte:item.quantity} },
      { $inc:{stock:-item.quantity} }, {new:true}
    );
    if (!updated) {
      await Order.findByIdAndDelete(order._id);
      for (const previous of orderItems) {
        if (String(previous.product) === String(item.product)) break;
        await Product.updateOne({_id:previous.product},{$inc:{stock:previous.quantity}});
      }
      return res.status(409).json({success:false,message:'Stock changed during checkout. Please retry.'});
    }
  }
  res.status(201).json({success:true,order});
}
export async function myOrders(req,res) {
  const orders = await Order.find({user:req.user._id}).sort({createdAt:-1});
  res.json({success:true,orders});
}
