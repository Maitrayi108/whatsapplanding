export default function Footer() {
  const footerStyle = {
    backgroundColor: '#f5f5f5',
    color: '#555',
    textAlign: 'center',
    padding: '30px 20px',
    fontFamily: 'Arial, sans-serif',
    fontSize: '0.95rem',
    borderTop: '1px solid #e0e0e0',
    marginTop: '60px',
  };

  const linkContainerStyle = {
    marginTop: '10px',
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
  };

  const linkStyle = {
    color: '#555',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'color 0.3s ease',
    fontSize: '1rem',
  };

  const iconStyle = {
    fontSize: '1.1rem',
  };

  const hoverEffect = (e) => (e.target.style.color = '#4CAF50');
  const leaveEffect = (e) => (e.target.style.color = '#555');

  return (
    <footer style={footerStyle}>
      <div>© 2025 MyBrand. All rights reserved.</div>
      <div style={linkContainerStyle}>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onMouseEnter={hoverEffect}
          onMouseLeave={leaveEffect}
        >
          <span style={iconStyle}>📸</span> Instagram
        </a>
        <a
          href="mailto:info@mybrand.com"
          style={linkStyle}
          onMouseEnter={hoverEffect}
          onMouseLeave={leaveEffect}
        >
          <span style={iconStyle}>✉️</span> Email Us
        </a>
      </div>
    </footer>
  );
}
