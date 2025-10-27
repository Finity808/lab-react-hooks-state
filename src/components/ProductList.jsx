import React from 'react'
import ProductCard from './ProductCard'

// Sample product data (for display purposes only)
export const sampleProducts = [
  { id: 1, name: 'Apple', price: '$1.00', category: 'Fruits', inStock: true },
  { id: 2, name: 'Milk', price: '$2.50', category: 'Dairy', inStock: false }
]

/**
 * accepts:
 * - products: array (App passes already-filtered list)
 * - onAddToCart: function(product)
 */
const ProductList = ({ products = sampleProducts, onAddToCart }) => {
  // App already filtered via category; if this component is used standalone,
  // it will fall back to sampleProducts above.
  const visible = products

  if (!visible || visible.length === 0) {
    return (
      <div>
        <h2>Available Products</h2>
        <p>No products to show.</p>
      </div>
    )
  }

  return (
    <div>
      <h2>Available Products</h2>

      {/* products already filtered by App's selected category */}
      {visible.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={() => onAddToCart && onAddToCart(product)}
        />
      ))}
    </div>
  )
}

export default ProductList
