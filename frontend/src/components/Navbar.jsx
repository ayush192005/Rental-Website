
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = ({
    token,
    onLogout,
    user,
    onOpenAddModal,
    darkMode,
    onToggleTheme
}) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const bg = darkMode ? '#1E1E1E' : '#FFFFFF';
    const text = darkMode ? '#F5F5F5' : '#111111';
    const border = darkMode ? '#333333' : '#EAEAEA';

    const closeMenu = () => setMenuOpen(false);

    // Close mobile menu when Escape is pressed
    useEffect(() => {
        if (!menuOpen) return;

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        };

        window.addEventListener('keydown', handleEscape);

        return () => {
            window.removeEventListener('keydown', handleEscape);
        };
    }, [menuOpen]);

    const handleLogout = () => {
        closeMenu();

        if (onLogout) {
            onLogout();
        } else {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/';
        }
    };

    const navLinkClass = ({ isActive }) =>
        isActive ? 're-nav-link re-nav-link--active' : 're-nav-link';

    return (
        <>
            <header
                className="re-header"
                style={{
                    backgroundColor: bg,
                    color: text,
                    borderColor: border
                }}
            >
                {/* Brand */}
                <Link
                    to="/"
                    className="re-brand"
                    onClick={closeMenu}
                >
                    <div className="re-logo">R</div>

                    <span
                        className="re-brand-name"
                        style={{ color: text }}
                    >
                        RentEase
                    </span>
                </Link>

                {/* Mobile menu button */}
                <button
                    type="button"
                    className={`re-burger${menuOpen ? ' re-burger--open' : ''}`}
                    style={{ borderColor: border }}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    aria-controls="re-menu"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                {/* Navigation and actions */}
                <div
                    id="re-menu"
                    className={`re-menu${menuOpen ? ' re-menu--open' : ''}`}
                    style={{
                        backgroundColor: bg,
                        borderColor: border
                    }}
                >
                    <nav className="re-nav">
                        <NavLink
                            to="/"
                            end
                            className={navLinkClass}
                            onClick={closeMenu}
                        >
                            All Catalog
                        </NavLink>

                        <NavLink
                            to="/furniture"
                            className={navLinkClass}
                            onClick={closeMenu}
                        >
                            Furniture
                        </NavLink>

                        <NavLink
                            to="/appliances"
                            className={navLinkClass}
                            onClick={closeMenu}
                        >
                            Appliances
                        </NavLink>

                        {token && (
                            <NavLink
                                to="/my-bookings"
                                className={navLinkClass}
                                onClick={closeMenu}
                            >
                                My Bookings
                            </NavLink>
                        )}
                    </nav>

                    <div className="re-actions">
                        {/* Theme toggle */}
                        <button
                            type="button"
                            className="re-pill re-pill--theme"
                            onClick={onToggleTheme}
                            style={{
                                borderColor: border,
                                background: darkMode ? '#333333' : '#F0F0F0',
                                color: text
                            }}
                        >
                            {darkMode ? 'Light Mode' : 'Dark Mode'}
                        </button>

                        {token ? (
                            <>
                                {/* Add property */}
                                <button
                                    type="button"
                                    className="re-btn-list"
                                    onClick={() => {
                                        closeMenu();
                                        onOpenAddModal?.();
                                    }}
                                >
                                    + List Product
                                </button>

                                {/* User greeting */}
                                <span
                                    className="re-hi"
                                    style={{
                                        color: darkMode ? '#AAAAAA' : '#666666'
                                    }}
                                >
                                    Hi, <strong>{user?.name || 'User'}</strong>
                                </span>

                                {/* Logout */}
                                <button
                                    type="button"
                                    className="re-pill"
                                    onClick={handleLogout}
                                    style={{
                                        borderColor: border,
                                        background: darkMode ? '#2A2A2A' : '#FAFAFA',
                                        color: text
                                    }}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <span
                                className="re-hi"
                                style={{
                                    color: darkMode ? '#AAAAAA' : '#777777'
                                }}
                            >
                                Sign in to rent
                            </span>
                        )}
                    </div>
                </div>
            </header>

            {/* Mobile menu backdrop */}
            {menuOpen && (
                <div
                    className="re-backdrop"
                    onClick={closeMenu}
                    aria-hidden="true"
                />
            )}
        </>
    );
};

export default Navbar;
