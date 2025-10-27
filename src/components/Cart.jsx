import React from 'react'

/**
 * props:
 * - items: array of products [{ id, name }]
 * - display each one as: "{name} is in your cart."
 */
const Cart = ({ items = [] }) => {
  return (
    <div>
      <h2>Shopping Cart {items.length ? `(${items.length})` : ''}</h2>
      <ul>
        {items.length === 0 ? (
          <li>Your cart is empty.</li>
        ) : (
          items.map((item, idx) => (
            <li key={`${item.id}-${idx}`}>{item.name} is in your cart.</li>
          ))
        )}
      </ul>
    </div>
  )
}

export default Cart
