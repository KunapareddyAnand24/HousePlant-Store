import React from 'react';

const LandingPage = () => (
  <div style={{ backgroundImage: 'url(https://images.unsplash.com/photo-plant)', padding: '50px', color: 'white' }}>
    <h2>Welcome to the Houseplant Store</h2>
    <p>Beautiful houseplants for your home!</p>
    <button onClick={() => window.location.href='/products'}>Get Started</button>
  </div>
);

export default LandingPage;
