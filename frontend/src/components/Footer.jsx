import { Link } from 'react-router-dom';

const Footer = ({ token, darkMode }) => (
    <footer className="re-footer" style={{ background: darkMode ? '#1A1A1A' : '#111111' }}>
        <div className="re-footer-inner">
            <div>
                <div className="re-footer-brand">RentEase</div>
                <p className="re-footer-text">
                    RentEase Furniture and Appliance Rental Platform. Project Submission Build.
                </p>
            </div>
            <nav className="re-footer-links" aria-label="Footer">
                <Link to="/">All Catalog</Link>
                <Link to="/furniture">Furniture</Link>
                <Link to="/appliances">Appliances</Link>
                {token && <Link to="/my-bookings">My Bookings</Link>}
            </nav>
        </div>
    </footer>
);

export default Footer;
