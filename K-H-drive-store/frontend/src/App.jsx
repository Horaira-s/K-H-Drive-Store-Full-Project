
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

import { CartProvider } from './context/CartContext.jsx';

import Header from './components/Header.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Auth from './pages/Auth.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Account from './pages/Account.jsx';
import Admin from './pages/Admin.jsx';
import PaymentResult from './pages/PaymentResult.jsx';

// Website Footer
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        <Link className="logo logo-light" to="/">
          <span className="logo-mark">K-H</span>

          <span>
            K-H DRIVE <small>STORE</small>
          </span>
        </Link>

        <p>
          Everything for your ride. Motorcycle and car accessories,
          carefully selected for Bangladesh.
        </p>

        <div className="footer-links">
          <Link to="/shop">Shop</Link>
          <Link to="/account">My Account</Link>
          <Link to="/cart">Shopping Bag</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} K-H Drive Store. All rights reserved.
        </span>

        <span>
          Prices in Bangladeshi Taka (BDT)
        </span>
      </div>
    </footer>
  );
}

// Application Routes
function AppRoutes() {
  return (
    <>
      <Header />

      <main className="main">
        <Routes>

          {/* Public Pages */}
          <Route path="/" element={<Home />} />

          <Route path="/shop" element={<Shop />} />

          <Route path="/product/:id" element={<Product />} />

          <Route path="/login" element={<Auth />} />

          <Route
            path="/register"
            element={<Auth mode="register" />}
          />

          <Route path="/cart" element={<Cart />} />

          <Route
            path="/payment-result"
            element={<PaymentResult />}
          />

          {/* Protected User Pages */}
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <Account />
              </ProtectedRoute>
            }
          />

          {/* Admin Page */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute admin>
                <Admin />
              </ProtectedRoute>
            }
          />

          {/* 404 Page */}
          <Route
            path="*"
            element={
              <div className="empty-state">
                <h2>404 - Page Not Found</h2>

                <p>
                  Sorry, the page you are looking for does not exist.
                </p>

                <Link to="/" className="btn btn-dark">
                  Back to Home
                </Link>
              </div>
            }
          />

        </Routes>
      </main>

      <Footer />
    </>
  );
}

// Main Application
export default function App() {
  return (
    <CartProvider>
      <AppRoutes />
    </CartProvider>
  );
}
