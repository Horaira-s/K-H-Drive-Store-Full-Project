import {Router} from 'express';
import {protect,adminOnly} from '../middleware/auth.js';
import {adminProducts,createProduct,updateProduct,deleteProduct,adminOrders,updateOrder} from '../controllers/admin.controller.js';
const router=Router();
router.use(protect,adminOnly);
router.get('/products',adminProducts); router.post('/products',createProduct);
router.put('/products/:id',updateProduct); router.delete('/products/:id',deleteProduct);
router.get('/orders',adminOrders); router.patch('/orders/:id',updateOrder);
export default router;
