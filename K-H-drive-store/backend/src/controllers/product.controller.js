import Product from '../models/Product.js';
export async function listProducts(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(48, Math.max(1, Number(req.query.limit) || 12));
  const filter = { isActive:true };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.vehicleType) filter.vehicleType = req.query.vehicleType;
  if (req.query.search) filter.name = { $regex:req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options:'i' };
  const [products,total] = await Promise.all([
    Product.find(filter).sort({ featured:-1, createdAt:-1 }).skip((page-1)*limit).limit(limit),
    Product.countDocuments(filter)
  ]);
  res.json({ success:true, products, pagination:{ page, limit, total, pages:Math.ceil(total/limit) } });
}
export async function getProduct(req,res) {
  const product = await Product.findOne({ _id:req.params.id, isActive:true });
  if (!product) return res.status(404).json({ success:false, message:'Product not found' });
  res.json({ success:true, product });
}
