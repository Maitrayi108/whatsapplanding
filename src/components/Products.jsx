export default function ProductList() {
  const products = [
    {
      name: 'Classic T-Shirt',
      price: '$25',
      image: '/Assets/tshirt.jpg',
    },
    {
      name: 'Noise Smartwatch',
      price: '$85',
      image: '/Assets/watch.jpg',
    },
    {
      name: 'Leather Wallet',
      price: '$40',
      image: '/Assets/wallet.jpg',
    },
  ];

  const containerStyle = {
    padding: '60px 20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#ffffff',
    textAlign: 'center',
  };

  const headingStyle = {
    fontSize: '2rem',
    marginBottom: '30px',
    color: '#222',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '25px',
    maxWidth: '1000px',
    margin: '0 auto',
  };

  const cardStyle = {
    border: '1px solid #eee',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    transition: 'transform 0.2s',
    cursor: 'pointer',
  };

  const imageStyle = {
    width: '100%',
    borderRadius: '8px',
    marginBottom: '15px',
  };

  const nameStyle = {
    fontSize: '1.1rem',
    fontWeight: 600,
    marginBottom: '8px',
  };

  const priceStyle = {
    color: '#4CAF50',
    fontWeight: 500,
    fontSize: '1rem',
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Products</h2>
      <div style={gridStyle}>
        {products.map((product, index) => (
          <div
            key={index}
            style={cardStyle}
            onClick={() => window.location.href = `/products/${index}`}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <img src={product.image} alt={product.name} style={imageStyle} />
            <div style={nameStyle}>{product.name}</div>
            <div style={priceStyle}>{product.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
