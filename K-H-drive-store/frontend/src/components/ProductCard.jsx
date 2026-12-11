
import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Check,
  AlertCircle,
  ImageOff
} from 'lucide-react';

import { useCart } from '../context/CartContext.jsx';
import { getProductImageUrl } from '../utils/productImages.js';

// ==========================================
// BDT CURRENCY FORMATTER
// ==========================================

export const taka = (amount) =>
  new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    maximumFractionDigits: 0
  }).format(Number(amount) || 0);

// ==========================================
// PRODUCT CARD COMPONENT
// ==========================================

export default function ProductCard({ product }) {
  const { add } = useCart();

  const {
    _id,
    name,
    category,
    subcategory,
    vehicleType,
    price,
    discountPrice,
    stock,
    images = [],
    imageIsIllustrative,
    priceIsEstimate,
    featured
  } = product;

  const image = images?.[0];

  const hasDiscount =
    discountPrice != null &&
    Number(discountPrice) > 0 &&
    Number(discountPrice) < Number(price);

  const displayPrice = hasDiscount
    ? discountPrice
    : price;

  const isAvailable = Number(stock) > 0;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((Number(price) - Number(discountPrice)) /
          Number(price)) * 100
      )
    : 0;

  const handleAddToCart = () => {
    if (!isAvailable) return;
    add(product);
  };

  return (
    <article className="product-card">

      {/* PRODUCT IMAGE */}
      <Link
        to={`/product/${_id}`}
        className="product-photo"
      >
        {image ? (
          <img
            src={getProductImageUrl(image)}
            alt={name}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
              event.currentTarget.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}

        <div
          className="no-photo"
          style={{ display: image ? 'none' : 'flex' }}
        >
          <ImageOff size={30} />
          <span>K-H DRIVE STORE</span>
        </div>

        {/* CATEGORY */}
        <span className="category-tag">
          {category}
        </span>

        {imageIsIllustrative && (
          <span className="illustrative-badge">
            Illustrative image
          </span>
        )}

        {/* FEATURED BADGE */}
        {featured && (
          <span className="featured-badge">
            Featured
          </span>
        )}

        {/* DISCOUNT BADGE */}
        {hasDiscount && (
          <span className="discount-badge">
            {discountPercentage}% OFF
          </span>
        )}
      </Link>

      {/* PRODUCT INFORMATION */}
      <div className="product-info">

        <span className="muted">
          {subcategory || vehicleType || 'Accessories'}
        </span>

        <Link to={`/product/${_id}`}>
          <h3>{name}</h3>
        </Link>

        {/* PRODUCT PRICE */}
        <div className="product-price">

          {priceIsEstimate && (
            <span className="estimate-label">Estimate</span>
          )}

          <strong className="current-price">
            {taka(displayPrice)}
          </strong>

          {hasDiscount && (
            <del className="old-price">
              {taka(price)}
            </del>
          )}

        </div>

        {/* STOCK STATUS */}
        <div className="stock-status">
          {isAvailable ? (
            <span className="in-stock">
              <Check size={14} />
              In Stock ({stock})
            </span>
          ) : (
            <span className="out-of-stock">
              <AlertCircle size={14} />
              Out of Stock
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <div className="product-buy">

          <button
            type="button"
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={!isAvailable}
          >
            <ShoppingBag size={17} />

            {isAvailable ? 'Add to Cart' : 'Unavailable'}
          </button>

        </div>

      </div>
    </article>
  );
}
