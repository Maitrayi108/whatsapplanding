import React, { useEffect, useState } from 'react';

export default function Home() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    // Trigger animation on mount
    setFadeIn(true);
  }, []);

  const containerStyle = {
    fontFamily: 'Arial, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    padding: '40px 20px',
    backgroundColor: '#f9f9f9',
    color: '#333',
    transition: 'opacity 1.5s ease-in-out',
    opacity: fadeIn ? 1 : 0,
  };

  const headingStyle = {
    fontSize: '2.5rem',
    marginBottom: '20px',
    fontWeight: '600',
    textAlign: 'center',
  };

  const paragraphStyle = {
    fontSize: '1.1rem',
    maxWidth: '600px',
    textAlign: 'center',
    lineHeight: '1.6',
    marginBottom: '30px',
  };

  const imageStyle = {
    width: '100%',
    maxWidth: '800px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    marginBottom: '40px',
  };

  const buttonStyle = {
    padding: '12px 24px',
    fontSize: '1rem',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#4CAF50',
    color: '#fff',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  };

  const handleButtonHover = (e) => {
    e.target.style.backgroundColor = '#45a049';
  };

  const handleButtonLeave = (e) => {
    e.target.style.backgroundColor = '#4CAF50';
  };

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Welcome to MyStore</h1>
      <p style={paragraphStyle}>
        Discover handpicked lifestyle essentials curated just for you.
        Minimalistic design meets modern convenience. Start your journey today.
      </p>
      <img
        src={"/Assets/bannerimage.png"}
        alt="Modern store banner"
        style={imageStyle}
      />
      <button
        style={buttonStyle}
        onMouseEnter={handleButtonHover}
        onMouseLeave={handleButtonLeave}
        onClick={() => window.open('https://wa.me/1234567890', '_blank')}
      >
        Chat with Us on WhatsApp
      </button>
    </div>
  );
}
