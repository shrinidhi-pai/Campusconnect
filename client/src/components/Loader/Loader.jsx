import React from 'react';
import './Loader.css';

const Loader = ({ fullPage = false }) => {
  if (fullPage) {
    return (
      <div className="loader-container full-page">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="loader-container">
      <div className="spinner"></div>
    </div>
  );
};

export default Loader;
