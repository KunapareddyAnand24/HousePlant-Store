import React, { useState } from 'react';

const products = [
  { id: 1, name: 'Fiddle Leaf Fig', price: 30 },
  { id: 2, name: 'Snake Plant', price: 20 },
  // Add more plants...
];

const ProductPage = () => {
  const [cartCount, setCartCount] = useState(0);
  const [disabledIds, setDisabledIds] = useState([]);

  const handleAddToCart = (product) => {
    if (!disabledIds.includes(product.id)) {
      setCartCount(cartCount + 1);
      setDisabledIds([...disabledIds, product.id]);
    }
  };

  return (
    <div>
      <h2>Houseplants for Sale</h2>
      <div>
        {products.map((product) => (
          <div key={product.id} style={{ border: '1px solid black', padding: '10px', margin: '10px' }}>
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
            <button
              disabled={disabledIds.includes(product.id)}
              onClick={() => handleAddToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      <p>Cart Items: {cartCount}</p>
    </div>
  );
};

export default ProductPage;
