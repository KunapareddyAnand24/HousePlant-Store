import React, { useState } from 'react';
import './App.css';

function LandingPage({ navigate }) {
  return (
    <div>
      <header>
        <h1>Houseplant Store</h1>
        <nav>
          <a href="#" onClick={() => navigate('home')}>Home</a>
          <a href="#" onClick={() => navigate('products')}>Products</a>
          <a href="#" onClick={() => navigate('cart')}>Cart</a>
        </nav>
      </header>
      <h2>Welcome to the Houseplant Store</h2>
      <p>Beautiful houseplants for your home!</p>
      <button onClick={() => navigate('products')}>Get Started</button>
    </div>
  );
}

const PLANTS = [
  { id: 1, name: "Fiddle Leaf Fig", price: 30, category: "Large" },
  { id: 2, name: "Snake Plant", price: 20, category: "Low-light" },
  { id: 3, name: "Aloe Vera", price: 15, category: "Succulent" },
  { id: 4, name: "Peace Lily", price: 25, category: "Flowering" },
  { id: 5, name: "Pothos", price: 12, category: "Low-light" },
  { id: 6, name: "Cactus", price: 10, category: "Succulent" },
];

function ProductPage({ addToCart, cart, navigate }) {
  const [disabled, setDisabled] = useState(Array(PLANTS.length).fill(false));
  const categories = Array.from(new Set(PLANTS.map(p => p.category)));

  return (
    <div>
      <header>
        <h1>Houseplant Store</h1>
        <nav>
          <a href="#" onClick={() => navigate('home')}>Home</a>
          <a href="#" onClick={() => navigate('products')}>Products</a>
          <a href="#" onClick={() => navigate('cart')}>Cart ({cart.length})</a>
        </nav>
      </header>
      <h2>Available Houseplants</h2>
      {categories.map(category => (
        <div key={category} className="category">
          <h3>{category}</h3>
          {PLANTS.filter(p => p.category === category).map((plant, idx) => (
            <div key={plant.id} className="product-item">
              <span>{plant.name} - ${plant.price}</span>
              <button
                disabled={disabled[idx]}
                onClick={() => {
                  addToCart(plant);
                  const newDisabled = [...disabled];
                  newDisabled[idx] = true;
                  setDisabled(newDisabled);
                }}
              >Add to Cart</button>
            </div>
          ))}
        </div>
      ))}
      <button onClick={() => navigate('cart')}>Go to Cart ({cart.length})</button>
      <button onClick={() => navigate('home')}>Back to Home</button>
    </div>
  );
}

function CartPage({ cart, updateCartQty, removeFromCart, navigate }) {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <div>
      <header>
        <h1>Houseplant Store</h1>
        <nav>
          <a href="#" onClick={() => navigate('home')}>Home</a>
          <a href="#" onClick={() => navigate('products')}>Products</a>
          <a href="#" onClick={() => navigate('cart')}>Cart ({cart.length})</a>
        </nav>
      </header>
      <h2>Your Cart</h2>
      <div className="cart-summary">
        <p>Total plants: {totalItems}</p>
        <p>Total cost: ${totalCost}</p>
      </div>
      {cart.map(item => (
        <div key={item.id} className="product-item">
          <span>{item.name} (${item.price}) x {item.qty}</span>
          <div className="cart-buttons">
            <button onClick={() => updateCartQty(item.id, 1)}>+</button>
            <button onClick={() => updateCartQty(item.id, -1)} disabled={item.qty === 1}>-</button>
            <button onClick={() => removeFromCart(item.id)}>Delete</button>
          </div>
        </div>
      ))}
      <button onClick={() => alert('Coming Soon')}>Checkout</button>
      <button onClick={() => navigate('products')}>Continue Shopping</button>
    </div>
  );
}

function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);

  const addToCart = (plant) => {
    setCart(prev => {
      if (prev.find(item => item.id === plant.id)) return prev;
      return [...prev, { ...plant, qty: 1 }];
    });
  };

  const updateCartQty = (id, delta) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  return (
    <>
      {page === 'home' && <LandingPage navigate={setPage} />}
      {page === 'products' && <ProductPage addToCart={addToCart} cart={cart} navigate={setPage} />}
      {page === 'cart' && <CartPage cart={cart} updateCartQty={updateCartQty} removeFromCart={removeFromCart} navigate={setPage} />}
    </>
  );
}

export default App;
