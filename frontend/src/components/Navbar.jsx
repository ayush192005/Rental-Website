
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ token, onLogout, onOpenAddModal, darkMode, onToggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const textColor = darkMode ? '#F5F5F5' : '#111111';
  const navBg = darkMode ? '#1E1E1E' : '#FFFFFF';
  const border = darkMode ? '#333333' : '#EAEAEA';

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogoutClick = () => {
    closeMenu();

    if (onLogout) {
      onLogout();
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
  };

  const linkStyle = {
    textDecoration: 'none',
    color: textColor,
    fontSize: '14px',
    fontWeight: '500',
  };

  return (
    <>
      <style>
        {`
          @media (min-width: 769px) {
            .desktop-nav-links { display: flex !important; }
            .mobile-hamburger-btn { display: none !important; }
            .mobile-dropdown-menu { display: none !important; }
          }

          @media (max-width: 768px) {
            .desktop-nav-links { display: none !important; }
            .mobile-hamburger-btn { display: flex !important; }
          }
        `}
      </style>

      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          backgroundColor: navBg,
          borderBottom: `1px solid ${border}`,
          fontFamily: "'Inter', sans-serif",
          transition: 'background-color 0.3s',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 24px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          <Link
            to="/"
            onClick={closeMenu}
            style={{
              textDecoration: 'none',
              color: textColor,
              fontWeight: '800',
              fontSize: '18px',
            }}
          >
            RentEase
          </Link>

          {token && (
            <div
              className="desktop-nav-links"
              style={{ gap: '24px', alignItems: 'center' }}
            >
              <Link to="/" style={linkStyle}>Home</Link>
              <Link to="/furniture" style={linkStyle}>Furniture</Link>
              <Link to="/appliances" style={linkStyle}>Appliances</Link>
              <Link
                to="/my-bookings"
                style={{ ...linkStyle, color: '#F2542D', fontWeight: '600' }}
              >
                My Bookings
              </Link>
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button
              onClick={onToggleTheme}
              style={{
                background: 'transparent',
                border: `1px solid ${border}`,
                borderRadius: '20px',
                padding: '5px 10px',
                color: textColor,
                cursor: 'pointer',
                fontSize: '12px',
              }}
              aria-label="Toggle dark mode"
            >
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>

            {token && (
              <button
                onClick={() => {
                  closeMenu();
                  onOpenAddModal();
                }}
                style={{
                  backgroundColor: '#F2542D',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '6px 12px',
                  fontWeight: '600',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                List
              </button>
            )}

            {token && (
              <button
                className="desktop-nav-links"
                onClick={handleLogoutClick}
                style={{
                  backgroundColor: 'transparent',
                  color: textColor,
                  border: `1px solid ${border}`,
                  borderRadius: '6px',
                  padding: '6px 12px',
                  fontWeight: '500',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Logout
              </button>
            )}

            {token && (
              <button
                className="mobile-hamburger-btn"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                style={{
                  background: 'transparent',
                  border: `1px solid ${border}`,
                  borderRadius: '6px',
                  padding: '6px 10px',
                  color: textColor,
                  cursor: 'pointer',
                  fontSize: '13px',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? 'Close' : 'Menu'}
              </button>
            )}

            {!token && (
              <button
                onClick={() => navigate('/')}
                style={{
                  backgroundColor: '#F2542D',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '6px 12px',
                  fontWeight: '600',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Login
              </button>
            )}
          </div>
        </div>

        {token && isMenuOpen && (
          <div
            className="mobile-dropdown-menu"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              padding: '16px 24px',
              backgroundColor: navBg,
              borderTop: `1px solid ${border}`,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
          >
            <Link to="/" onClick={closeMenu} style={linkStyle}>
              Home
            </Link>

            <Link to="/furniture" onClick={closeMenu} style={linkStyle}>
              Furniture
            </Link>

            <Link to="/appliances" onClick={closeMenu} style={linkStyle}>
              Appliances
            </Link>

            <Link
              to="/my-bookings"
              onClick={closeMenu}
              style={{ ...linkStyle, color: '#F2542D', fontWeight: '600' }}
            >
              My Bookings
            </Link>

            <hr style={{ border: `0.5px solid ${border}`, margin: '4px 0' }} />

            <button
              onClick={handleLogoutClick}
              style={{
                backgroundColor: 'transparent',
                color: '#F2542D',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: '600',
                padding: '6px 0',
              }}
            >
              Logout
            </button>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
