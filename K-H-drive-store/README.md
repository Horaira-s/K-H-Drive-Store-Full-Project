# K-H Drive Store — Full-stack starter

Automotive accessories e-commerce for Bangladesh (motorcycle + car accessories).

## Stack
- Frontend: React + Vite + JavaScript
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Authentication: JWT + bcrypt
- Payment: SSLCOMMERZ integration scaffold (requires merchant credentials)

## Requirements
- Node.js 20+
- MongoDB local service or MongoDB Atlas

## Install
1. Extract ZIP and open `k-h-drive-store-full` in VS Code.
2. Run `npm run install:all` from the project root.
3. Copy `backend/.env.example` to `backend/.env`.
4. Set `MONGODB_URI`, `JWT_SECRET`, and (when approved) SSLCOMMERZ credentials.
5. Run `npm run dev`.
6. Frontend: http://localhost:5173
7. API health: http://localhost:5000/api/health

For development over a local network, open the frontend using the computer's LAN IP. The backend permits localhost and private-LAN browser origins in development. In production, set `CLIENT_URL` to the exact frontend origin(s), comma-separated if needed.

## First admin
Register a normal account through the UI. Then, in MongoDB, change that user's `role` to `admin` manually. Do not expose a public admin signup endpoint.

## Included features
- Customer registration/login and profile
- Product catalog, search, category and vehicle-type filters
- Vehicle compatibility fields
- Shopping cart (local browser storage)
- Checkout and order creation
- Admin product CRUD and order status management
- SSLCOMMERZ hosted checkout initiation, IPN receiver and server-side validation scaffold

## Import accessory photo catalog
The motorcycle and car photo packs contain illustrative AI-generated images, not verified supplier product photos. Copy the images into `frontend/public/images/draft-catalog/motorcycle/` and `frontend/public/images/draft-catalog/car/`, then run `npm run catalog:photos --prefix backend` from the project root to import the 48 catalog entries.

The importer marks prices as estimates and images as illustrative. New entries start active with a stock quantity of 2; this is only an initial value and must be updated to match actual inventory. On later imports, existing stock and active status are preserved. Confirm final prices, specifications, supplier details, compatibility, and any safety requirements before fulfilling orders.

## Payment setup
Set:
- `SSLCOMMERZ_STORE_ID`
- `SSLCOMMERZ_STORE_PASSWORD`
- `SSLCOMMERZ_IS_LIVE=false` for sandbox, `true` for production
- `CLIENT_URL` and `SERVER_URL` to publicly reachable HTTPS URLs for gateway testing

Payment activation requires a merchant account and gateway approval. Verify current SSLCOMMERZ documentation, fees, sandbox credentials, supported channels and merchant requirements before going live. Test the entire payment flow in sandbox first. Do not accept payment confirmation based only on a browser redirect.

## Security / production checklist
This is a complete learning/development foundation, not a certified production deployment. Before launch add email/phone verification, password reset, CSRF protection if using cookies, stricter schema validation, audit logs, image upload service, backups, monitoring, HTTPS, shipping integration, tax/accounting review and professional security testing.
Never store card details, CVV, OTP or mobile banking PIN. Use the gateway's hosted payment page.
Only list vehicle accessories permitted under applicable Bangladesh laws and regulations. Check road-use and product certification requirements per item.
