import axios from 'axios';
import crypto from 'crypto';

const isLive = process.env.SSLCOMMERZ_IS_LIVE === 'true';
const base = isLive ? 'https://securepay.sslcommerz.com' : 'https://sandbox.sslcommerz.com';

export async function initiateGatewayPayment(order, user) {
  const store_id = process.env.SSLCOMMERZ_STORE_ID;
  const store_passwd = process.env.SSLCOMMERZ_STORE_PASSWORD;
  if (!store_id || !store_passwd) throw new Error('SSLCOMMERZ merchant credentials are not configured');
  const server = process.env.SERVER_URL;
  const client = process.env.CLIENT_URL;
  const tran_id = `KH-${order._id}-${crypto.randomBytes(4).toString('hex')}`;
  const payload = {
    store_id, store_passwd, total_amount:order.total.toFixed(2), currency:'BDT',
    tran_id, success_url:`${server}/api/payments/success`,
    fail_url:`${server}/api/payments/fail`, cancel_url:`${server}/api/payments/cancel`,
    ipn_url:`${server}/api/payments/ipn`,
    shipping_method:'YES', product_name:'Automotive accessories',
    product_category:'Automotive', product_profile:'general',
    cus_name:order.shippingAddress.fullName, cus_email:user.email,
    cus_add1:order.shippingAddress.address, cus_city:order.shippingAddress.city,
    cus_postcode:'0000', cus_country:'Bangladesh',
    cus_phone:order.shippingAddress.phone,
    ship_name:order.shippingAddress.fullName, ship_add1:order.shippingAddress.address,
    ship_city:order.shippingAddress.city, ship_postcode:'0000', ship_country:'Bangladesh'
  };
  const {data} = await axios.post(`${base}/gwprocess/v4/api.php`, new URLSearchParams(payload).toString(), {
    headers:{'Content-Type':'application/x-www-form-urlencoded'}
  });
  if (data.status !== 'SUCCESS' || !data.GatewayPageURL) throw new Error(data.failedreason || 'Gateway session could not be created');
  order.transactionId = tran_id;
  await order.save();
  return data.GatewayPageURL;
}

export async function validateGatewayTransaction(val_id) {
  const store_id = process.env.SSLCOMMERZ_STORE_ID;
  const store_passwd = process.env.SSLCOMMERZ_STORE_PASSWORD;
  if (!store_id || !store_passwd) throw new Error('Payment gateway credentials are not configured');
  const {data} = await axios.get(`${base}/validator/api/validationserverAPI.php`, {
    params:{val_id, store_id, store_passwd, v:'1', format:'json'}
  });
  return data;
}
