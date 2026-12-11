
import React, { useState } from 'react';

import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, UserRound, Menu, X } from 'lucide-react';

import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);

  const { count } = useCart();
  const { user, logout } = useAuth();

  const closeMenu = () => setOpen(false);

  return (
    <header className="header">

      <button
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>

      <Link className="logo" to="/" onClick={closeMenu}>
        <span className="logo-mark">K-H</span>
        <span>
          K-H DRIVE <small>STORE</small>
        </span>
      </Link>

      <nav className={open ? 'nav nav-open' : 'nav'}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/shop" onClick={closeMenu}>Shop all</NavLink>
        <NavLink to="/shop?category=Motorcycle" onClick={closeMenu}>
          Motorcycle
        </NavLink>
        <NavLink to="/shop?category=Car" onClick={closeMenu}>
          Car
        </NavLink>
        <NavLink
          to="/shop?category=Tools%20%26%20Equipment"
          onClick={closeMenu}
        >
          Tools
        </NavLink>
      </nav>

      <div className="header-right">
        <Link
          to={user ? '/account' : '/login'}
          className="account-link"
        >
          <UserRound size={18} />
          <span>
            {user ? user.name?.split(' ')[0] : 'Account'}
          </span>
        </Link>

        <Link className="bag-link" to="/cart">
          <ShoppingBag size={19} />
          <b>{count}</b>
        </Link>

        {user && (
          <button className="logout-link" onClick={logout}>
            Logout
          </button>
        )}
      </div>

    </header>
  );
}
