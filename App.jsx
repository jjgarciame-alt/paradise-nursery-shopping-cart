import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleGoHome = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-content">
            <div className="landing-hero">
              <h1>Paradise Nursery</h1>
              <p>Donde el verde cobra vida dentro de tu hogar.</p>
              <button className="get-started-btn" onClick={handleGetStartedClick}>
                Comenzar
              </button>
            </div>
            <AboutUs />
          </div>
        </div>
      ) : (
        <ProductList onHomeClick={handleGoHome} />
      )}
    </div>
  );
}

export default App;
