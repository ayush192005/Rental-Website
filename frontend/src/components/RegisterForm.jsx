import { useState } from 'react';
import api from '../services/api';

const RegisterForm = ({ onSwitchToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('tenant');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/api/auth/register', { name, email, password, role });
            alert('Registration Successful! Please login.');
            onSwitchToLogin();
        } catch (err) {
            alert(err.response?.data?.msg || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="re-auth" style={{ fontFamily: "'Inter', sans-serif" }}>
            <div className="re-auth-card">
                <h2 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 6px 0', color: '#111' }}>Create Account</h2>
                <p style={{ fontSize: '13px', color: '#888', margin: '0 0 24px 0' }}>Join RentEase for flexible monthly rentals</p>

                <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #ECECEC', backgroundColor: '#FAFAFA', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                    />
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #ECECEC', backgroundColor: '#FAFAFA', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #ECECEC', backgroundColor: '#FAFAFA', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                    />
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #ECECEC', backgroundColor: '#FAFAFA', fontSize: '14px', color: '#555', outline: 'none', boxSizing: 'border-box' }}
                    >
                        <option value="tenant">I want to Rent (Tenant)</option>
                        <option value="owner">I want to List items (Owner)</option>
                    </select>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            marginTop: '10px',
                            width: '100%',
                            padding: '14px',
                            borderRadius: '12px',
                            border: 'none',
                            backgroundColor: '#F2542D',
                            color: '#FFFFFF',
                            fontSize: '15px',
                            fontWeight: '600',
                            cursor: 'pointer'
                        }}
                    >
                        {loading ? 'Creating...' : 'Sign Up'}
                    </button>
                </form>

                <p style={{ marginTop: '20px', fontSize: '13px', color: '#777' }}>
                    Already have an account?{' '}
                    <button type="button" onClick={onSwitchToLogin} style={{ background: 'none', border: 'none', color: '#F2542D', fontWeight: '600', cursor: 'pointer' }}>
                        Log In
                    </button>
                </p>
            </div>
        </div>
    );
};

export default RegisterForm;