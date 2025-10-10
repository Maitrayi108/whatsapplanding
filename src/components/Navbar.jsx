import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #eee',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    fontFamily: 'Arial, sans-serif',
  };

  const logoStyle = {
    fontSize: '1.6rem',
    fontWeight: 'bold',
    color: '#333',
    textDecoration: 'none',
  };

  const navLinksStyle = {
    display: 'flex',
    listStyle: 'none',
    gap: '24px',
    margin: 0,
    padding: 0,
  };

  const linkStyle = {
    textDecoration: 'none',
    color: '#555',
    fontSize: '1rem',
    fontWeight: 500,
    transition: 'color 0.3s ease',
  };

  const activeLinkStyle = {
    color: '#4CAF50',
    borderBottom: '2px solid #4CAF50',
    paddingBottom: '2px',
  };

  return (
    <nav style={navStyle}>
      <div>
        <Link to="/" style={logoStyle}>MyBrand</Link>
      </div>
      <ul style={navLinksStyle}>
        <li>
          <NavLink
            to="/"
            end
            style={({ isActive }) =>
              isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/products"
            style={({ isActive }) =>
              isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
            }
          >
            Products
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/categories"
            style={({ isActive }) =>
              isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
            }
          >
            Categories
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            style={({ isActive }) =>
              isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
            }
          >
            Contact Us
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

