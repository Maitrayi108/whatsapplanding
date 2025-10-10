export default function Categories() {
  const categories = [
    { name: 'Men', image: '/Assets/men.jpg' },
    { name: 'Women', image: '/Assets/women.jpg' },
    { name: 'Electronics', image: '/Assets/electronics.jpg' },
    { name: 'Home Decor', image: '/Assets/home.jpg' },
  ];

  const containerStyle = {
    padding: '60px 20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    textAlign: 'center',
  };

  const headingStyle = {
    fontSize: '2.2rem',
    marginBottom: '40px',
    fontWeight: 'bold',
    color: '#333',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '30px',
    maxWidth: '1000px',
    margin: '0 auto',
  };

  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  };

  const imageStyle = {
    width: '100%',
    borderRadius: '8px',
    marginBottom: '12px',
  };

  const nameStyle = {
    fontSize: '1.1rem',
    fontWeight: 500,
    color: '#333',
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Shop by Category</h2>
      <div style={gridStyle}>
        {categories.map((cat, index) => (
          <div
            key={index}
            style={cardStyle}
            onClick={() => window.location.href = `/products?category=${cat.name.toLowerCase()}`}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <img src={cat.image} alt={cat.name} style={imageStyle} />
            <div style={nameStyle}>{cat.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

