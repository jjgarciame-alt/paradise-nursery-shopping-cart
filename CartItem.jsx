import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

function CartItem({ onContinueShopping }) {
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const parsePrice = (costStr) => {
    return Number(String(costStr).replace(/[^0-9.]/g, '')) || 0;
  };

  const calculateItemTotal = (item) => {
    return parsePrice(item.cost) * item.quantity;
  };

  const calculateCartTotal = () => {
    return cartItems.reduce((total, item) => total + calculateItemTotal(item), 0);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (itemName) => {
    dispatch(removeItem(itemName));
  };

  const handleCheckout = () => {
    setCheckoutMessage('Próximamente: el proceso de pago estará disponible pronto.');
  };

  return (
    <div className="cart-page">
      <h2>Carrito de Compras</h2>
      <h3>Total del carrito: ${calculateCartTotal().toFixed(2)}</h3>

      {cartItems.length === 0 ? (
        <p style={{ marginTop: '1rem' }}>Tu carrito está vacío.</p>
      ) : (
        <div style={{ marginTop: '1rem' }}>
          {cartItems.map((item) => {
            const unitPrice = parsePrice(item.cost);
            const itemTotal = calculateItemTotal(item);
            return (
              <div key={item.name} className="cart-item-card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-thumb"
                />
                <div>
                  <h4>{item.name}</h4>
                  <p>Precio unitario: ${unitPrice.toFixed(2)}</p>
                  <p>
                    <strong>Total por planta: ${itemTotal.toFixed(2)}</strong>
                  </p>
                </div>
                <div className="qty-controls">
                  <button
                    className="qty-btn"
                    onClick={() => handleDecrement(item)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleRemove(item.name)}
                >
                  Eliminar
                </button>
              </div>
            );
          })}
        </div>
      )}

      {checkoutMessage && (
        <p style={{ marginTop: '1rem', fontWeight: 'bold', color: '#1b5e20' }}>
          {checkoutMessage}
        </p>
      )}

      <div className="cart-actions">
        <button className="add-to-cart-btn" onClick={onContinueShopping}>
          Continuar comprando
        </button>
        <button className="get-started-btn" onClick={handleCheckout}>
          Pagar
        </button>
      </div>
    </div>
  );
}

export default CartItem;
