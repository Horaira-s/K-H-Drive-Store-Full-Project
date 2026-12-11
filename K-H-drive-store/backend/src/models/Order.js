import mongoose from 'mongoose';
const itemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name: String, image: String, quantity: { type: Number, min: 1, required: true },
  unitPrice: { type: Number, min: 0, required: true }
}, { _id: false });
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [itemSchema],
  shippingAddress: {
    fullName: { type: String, required: true }, phone: { type: String, required: true },
    address: { type: String, required: true }, city: { type: String, required: true },
    area: { type: String, default: '' }
  },
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, default: 80 },
  total: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['cod', 'sslcommerz'], required: true },
  paymentStatus: { type: String, enum: ['unpaid', 'pending', 'paid', 'failed'], default: 'unpaid' },
  orderStatus: { type: String, enum: ['placed', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'placed' },
  transactionId: { type: String, default: '' }
}, { timestamps: true });
export default mongoose.model('Order', schema);
