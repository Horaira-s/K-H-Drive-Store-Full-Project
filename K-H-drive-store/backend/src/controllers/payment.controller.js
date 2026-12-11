import Order from '../models/Order.js';
import { initiateGatewayPayment, validateGatewayTransaction } from '../services/sslcommerz.service.js';

export async function startPayment(req,res) {
  const order = await Order.findOne({_id:req.body.orderId,user:req.user._id});
  if (!order) return res.status(404).json({success:false,message:'Order not found'});
  if (order.paymentMethod !== 'sslcommerz' || order.paymentStatus !== 'pending') return res.status(400).json({success:false,message:'This order is not awaiting online payment'});
  const paymentUrl = await initiateGatewayPayment(order,req.user);
  res.json({success:true,paymentUrl});
}
async function processValidation(valId) {
  const data = await validateGatewayTransaction(valId);
  if (!['VALID','VALIDATED'].includes(data.status)) return {ok:false,data};
  const order = await Order.findOne({transactionId:data.tran_id});
  if (!order) return {ok:false,data};
  if (Number(data.amount).toFixed(2) !== Number(order.total).toFixed(2) || data.currency !== 'BDT') return {ok:false,data};
  order.paymentStatus = 'paid';
  await order.save();
  return {ok:true,order,data};
}
export async function paymentSuccess(req,res) {
  try {
    const result = await processValidation(req.body.val_id);
    res.redirect(`${process.env.CLIENT_URL}/payment-result?status=${result.ok?'success':'pending'}`);
  } catch (e) { console.error(e); res.redirect(`${process.env.CLIENT_URL}/payment-result?status=error`); }
}
export async function paymentIpn(req,res) {
  try { if (req.body.val_id) await processValidation(req.body.val_id); res.status(200).send('OK'); }
  catch (e) { console.error('IPN validation error:',e.message); res.status(200).send('Received'); }
}
export async function paymentFail(req,res) {
  const order = await Order.findOne({transactionId:req.body.tran_id});
  if (order && order.paymentStatus !== 'paid') { order.paymentStatus='failed'; await order.save(); }
  res.redirect(`${process.env.CLIENT_URL}/payment-result?status=failed`);
}
export async function paymentCancel(req,res) {
  res.redirect(`${process.env.CLIENT_URL}/payment-result?status=cancelled`);
}
