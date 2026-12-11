
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { api } from '../api';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [params, setParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const category = params.get('category') || '';
  const search = params.get('search') || '';

  // Fetch products from MongoDB
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const query = new URLSearchParams();

      if (category) {
        query.set('category', category);
      }

      if (search.trim()) {
        query.set('search', search.trim());
      }

      const queryString = query.toString();

      const response = await api.get(
        `/products${queryString ? `?${queryString}` : ''}`
      );

      const fetchedProducts = response.data.products;

      if (!Array.isArray(fetchedProducts)) {
        throw new Error('Invalid product response from server.');
      }

      setProducts(fetchedProducts);

    } catch (err) {
      console.error('Product loading error:', err);

      setProducts([]);
      setError(
        'Unable to load products. Please check your backend connection.'
      );

    } finally {
      setLoading(false);
    }
  };

  // Reload when category or search changes
  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const query = new URLSearchParams();

        if (category) query.set('category', category);
        if (search.trim()) query.set('search', search.trim());

        const queryString = query.toString();

        const response = await api.get(
          `/products${queryString ? `?${queryString}` : ''}`
        );

        if (!cancelled) {
          const fetchedProducts = response.data.products;

          if (!Array.isArray(fetchedProducts)) {
            throw new Error('Invalid product response.');
          }

          setProducts(fetchedProducts);
        }

      } catch (err) {
        console.error('Product loading error:', err);

        if (!cancelled) {
          setProducts([]);
          setError(
            'Unable to load products. Please check your backend connection.'
          );
        }

      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, [category, search]);

  // Update category filter
  const handleCategoryChange = (event) => {
    const selectedCategory = event.target.value;
    const nextParams = new URLSearchParams(params);

    if (selectedCategory) {
      nextParams.set('category', selectedCategory);
    } else {
      nextParams.delete('category');
    }

    setParams(nextParams);
  };

  // Update search query
  const handleSearchChange = (event) => {
    const value = event.target.value;
    const nextParams = new URLSearchParams(params);

    if (value.trim()) {
      nextParams.set('search', value);
    } else {
      nextParams.delete('search');
    }

    setParams(nextParams);
  };

  // Clear filters
  const handleClearFilters = () => {
    setParams({});
  };

  // Page heading
  const pageTitle = category
    ? `${category} Accessories`
    : 'Shop All Accessories';

  const pageDescription =
    category === 'Motorcycle'
      ? 'Explore motorcycle accessories and riding essentials.'
      : category === 'Car'
      ? 'Discover practical and stylish accessories for your car.'
      : category === 'Tools & Equipment'
      ? 'Find tools and equipment for vehicle maintenance.'
      : category === 'Travel & Safety'
      ? 'Explore travel and emergency safety essentials.'
      : 'Explore our complete collection of motorcycle and car accessories.';

  return (
    <section className="page-section">

      {/* PAGE HEADING */}
      <div className="page-heading">
        <span className="eyebrow">
          K-H DRIVE STORE COLLECTION
        </span>

        <h1>
          {category ? (
            <>
              {category} <em>accessories.</em>
            </>
          ) : (
            <>
              Shop <em>everything.</em>
            </>
          )}
        </h1>

        <p>{pageDescription}</p>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="shop-tools">

        <input
          type="search"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search helmets, car mats, phone holders..."
          aria-label="Search products"
        />

        <select
          value={category}
          onChange={handleCategoryChange}
          aria-label="Filter products by category"
        >
          <option value="">All Categories</option>
          <option value="Motorcycle">Motorcycle Accessories</option>
          <option value="Car">Car Accessories</option>
          <option value="Tools & Equipment">
            Tools & Equipment
          </option>
          <option value="Travel & Safety">
            Travel & Safety
          </option>
        </select>

        {(category || search) && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="clear-filter-btn"
          >
            Clear Filters
          </button>
        )}

      </div>

      {/* PRODUCT RESULT INFORMATION */}
      <div className="shop-results-heading">
        <h2>{pageTitle}</h2>

        {!loading && !error && (
          <span>
            {products.length} products found
          </span>
        )}
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="loading">
          <p>Loading K-H Drive Store products...</p>
        </div>

      ) : error ? (

        /* ERROR */
        <div className="empty-state">
          <h3>Something went wrong</h3>
          <p>{error}</p>

          <button
            type="button"
            onClick={fetchProducts}
            className="clear-filter-btn"
          >
            Try Again
          </button>
        </div>

      ) : products.length > 0 ? (

        /* PRODUCT GRID */
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>

      ) : (

        /* NO PRODUCTS */
        <div className="empty-state">
          <h3>No products found</h3>

          <p>
            We couldn't find products matching your search.
            Try another category or search term.
          </p>

          <button
            type="button"
            onClick={handleClearFilters}
            className="clear-filter-btn"
          >
            View All Products
          </button>
        </div>

      )}

    </section>
  );
}
