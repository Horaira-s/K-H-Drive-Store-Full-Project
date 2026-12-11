import {Router} from 'express';
import {protect} from '../middleware/auth.js';
import {startPayment,paymentSuccess,paymentFail,paymentCancel,paymentIpn} from '../controllers/payment.controller.js';
const router=Router();
router.post('/start',protect,startPayment);
router.post('/success',paymentSuccess); router.post('/fail',paymentFail);
router.post('/cancel',paymentCancel); router.post('/ipn',paymentIpn);
export default router;
