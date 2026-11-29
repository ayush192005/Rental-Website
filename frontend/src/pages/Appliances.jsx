import { useEffect, useState } from 'react';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';
import ProductDetails from '../components/ProductDetails';
import { matchesCategory, toProductList } from '../utils/category';

const Appliances = ({ darkMode }) => {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAppliances = async () => {
            try {
                const res = await api.get('/api/properties');
                setProducts(toProductList(res.data).filter((p) => matchesCategory(p, 'appliance')));
            } catch (err) {
                console.error(err);
                setError('Could not load appliances. Please refresh and try again.');
            } finally {
                setLoading(false);
            }
        };
        fetchAppliances();
    }, []);

    const bg = darkMode ? '#121212' : '#FDFBF7';
    const textColor = darkMode ? '#F5F5F5' : '#111111';
    const subTextColor = darkMode ? '#AAAAAA' : '#666666';

    if (loading) return <div className="re-loading" style={{ color: textColor, backgroundColor: bg, flex: 1 }}>Loading Appliances Collection...</div>;

    return (
        <div className="re-page" style={{ backgroundColor: bg }}>
            <div className="re-container re-page-pad">
                <h1 className="re-page-title" style={{ color: textColor }}>Home Appliances</h1>
                <p className="re-page-sub" style={{ color: subTextColor }}>
                    {error || `Showing ${products.length} home appliances available for monthly rental.`}
                </p>

                <div className="re-grid">
                    {products.map((p) => (
                        <PropertyCard key={p._id} property={p} onSelectProduct={(item) => setSelectedProduct(item)} darkMode={darkMode} />
                    ))}
                </div>
            </div>
            {selectedProduct && <ProductDetails product={selectedProduct} onClose={() => setSelectedProduct(null)} darkMode={darkMode} />}
        </div>
    );
};

export default Appliances;
