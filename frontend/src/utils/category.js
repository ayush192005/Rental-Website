

export const FURNITURE_KEYS = ['furniture', 'bed', 'sofa', 'table'];
export const APPLIANCE_KEYS = ['appliance', 'fridge', 'washing machine', 'tv'];


export const CATEGORY_FILTERS = [
    { id: 'all', name: 'All Catalog' },
    { id: 'furniture', name: 'Furniture' },
    { id: 'appliance', name: 'Appliances' },
    { id: 'bed', name: 'Beds' },
    { id: 'sofa', name: 'Sofas' },
    { id: 'table', name: 'Tables' },
    { id: 'fridge', name: 'Fridges' },
    { id: 'washing machine', name: 'Washers' },
    { id: 'tv', name: 'Smart TVs' },
];

const detect = (text) => {
    const t = String(text || '').toLowerCase().trim();
    if (!t) return null;
    if (/\bbeds?\b|mattress/.test(t)) return 'bed';
    if (/sofa|couch|sectional/.test(t)) return 'sofa';
    if (/table|desk/.test(t)) return 'table';
    if (/fridge|refrigerator/.test(t)) return 'fridge';
    if (/wash|laundry/.test(t)) return 'washing machine';
    if (/\btvs?\b|television/.test(t)) return 'tv';
    if (/furniture|chair|wardrobe|almirah|cupboard|shelf|rack/.test(t)) return 'furniture';
    if (/appliance|\bacs?\b|air.?condition|microwave|oven|cooler|heater|geyser|purifier|\bfans?\b/.test(t)) {
        return 'appliance';
    }
    return null;
};


export const getCategoryKey = (product = {}) =>
    detect(product.category) || detect(product.title) || 'other';

export const matchesCategory = (product, catId) => {
    if (!catId || catId === 'all') return true;
    const key = getCategoryKey(product);
    if (catId === 'furniture') return FURNITURE_KEYS.includes(key);
    if (catId === 'appliance') return APPLIANCE_KEYS.includes(key);
    return key === catId;
};


export const toProductList = (data) => {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.properties)) return data.properties;
    return [];
};
