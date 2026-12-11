
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ImageOff
} from 'lucide-react';

import { api } from '../api';
import { useCart } from '../context/CartContext';
import { taka } from '../components/ProductCard';
import { getProductImageUrl } from '../utils/productImages.js';

export default function Product() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState(false);
  const [adding, setAdding] = useState(false);

  const { add } = useCart();

  useEffect(() => {
    let active = true;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');
        setProduct(null);
        setImageError(false);

        const response = await api.get(
          `/products/${encodeURIComponent(id)}`
        );

        if (active) {
          setProduct(response.data.product);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            'Product not found. Please try again.'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      active = false;
    };
  }, [id]);

  const handleAddToCart = async () => {
    if (!product || product.stock < 1 || adding) return;

    try {
      setAdding(true);
      await add(product);
    } catch (err) {
      console.error('Add to cart failed:', err);
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        Loading product...
      </div>
    );
  }

  if (error || !product) {
    return (
      <section className="empty-state">
        <AlertCircle size={32} />
        <h2>Product Not Found</h2>
        <p>{error || 'This product is currently unavailable.'}</p>
        <Link to="/shop" className="btn btn-dark">
          <ArrowLeft size={17} />
          Back to Shop
        </Link>
      </section>
    );
  }

  const {
    name,
    category,
    subcategory,
    description,
    price,
    discountPrice,
    stock,
    images,
    imageIsIllustrative,
    priceIsEstimate,
    vehicleType,
    compatibleBrands,
    compatibleModels,
    warranty,
    specifications,
    featured
  } = product;

  const hasDiscount =
    discountPrice != null &&
    Number(discountPrice) > 0 &&
    Number(discountPrice) < Number(price);

  const displayPrice = hasDiscount ? discountPrice : price;

  return (
    <section className="product-detail">

      {/* Product Image */}
      <div className="detail-image">

        {images?.[0] && !imageError ? (
          <img
            src={getProductImageUrl(images[0])}
            alt={name}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="no-photo">
            <ImageOff size={45} />
            <span>K-H DRIVE STORE</span>
            <small>Product image unavailable</small>
          </div>
        )}

        {featured && (
          <span className="featured-badge">
            Featured Product
          </span>
        )}

        {imageIsIllustrative && (
          <span className="illustrative-badge">
            Illustrative image
          </span>
        )}

        {hasDiscount && (
          <span className="discount-badge">
            Sale
          </span>
        )}

      </div>

      {/* Product Information */}
      <div className="detail-copy">

        <Link to="/shop" className="back-link">
          <ArrowLeft size={16} />
          Back to Shop
        </Link>

        <span className="eyebrow">
          {category || 'Automotive Accessories'}
          {subcategory ? ` / ${subcategory}` : ''}
        </span>

        <h1>{name}</h1>

        {/* Price */}
        <div className="detail-price">
          <span>{taka(displayPrice)}</span>

          {priceIsEstimate && (
            <small className="estimate-label">
              Estimated price
            </small>
          )}

          {hasDiscount && (
            <del>{taka(price)}</del>
          )}
        </div>

        {/* Description */}
        <p className="detail-description">
          {description || 'No product description available.'}
        </p>

        {/* Stock Status */}
        <div className="stock">
          {stock > 0 ? (
            <>
              <CheckCircle2 size={17} />
              <span>{stock} available</span>
            </>
          ) : (
            <>
              <AlertCircle size={17} />
              <span>Out of stock</span>
            </>
          )}
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          className="btn btn-dark"
          disabled={stock < 1 || adding}
          onClick={handleAddToCart}
        >
          <ShoppingBag size={18} />

          {adding
            ? 'Adding...'
            : stock < 1
              ? 'Out of Stock'
              : 'Add to Cart'}
        </button>

        {/* Product Details */}
        <div className="spec-list">

          <h3>Product Details</h3>

          <p>
            <strong>Product:</strong> {name}
          </p>

          <p>
            <strong>Category:</strong> {category || 'N/A'}
          </p>

          <p>
            <strong>Vehicle Type:</strong> {vehicleType || 'Universal'}
          </p>

          <p>
            <strong>Compatible Brands:</strong>{' '}
            {compatibleBrands?.length
              ? compatibleBrands.join(', ')
              : 'Universal'}
          </p>

          <p>
            <strong>Compatible Models:</strong>{' '}
            {compatibleModels?.length
              ? compatibleModels.join(', ')
              : 'Check product description'}
          </p>

          <p>
            <strong>Warranty:</strong> {warranty || 'Not specified'}
          </p>

          {/* Specifications */}
          {specifications &&
            Object.keys(specifications).length > 0 && (
              <div className="product-specifications">
                <h3>Specifications</h3>

                {Object.entries(specifications).map(([key, value]) => (
                  <p key={key}>
                    <strong>{key}:</strong> {String(value)}
                  </p>
                ))}
              </div>
            )}

        </div>

      </div>
    </section>
  );
}
