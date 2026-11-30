import { useState } from 'react';
import api from '../services/api';

const LoginForm = ({ onSwitchToRegister }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
           const res = await api.post('/api/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            if (res.data.user) localStorage.setItem('user', JSON.stringify(res.data.user));
            alert('Logged in successfully!');
            window.location.reload();
        } catch (error) {
            alert(error.response?.data?.msg || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="re-auth" style={{ fontFamily: "'Inter', sans-serif" }}>
            <div className="re-auth-card">
                <h2 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 6px 0', color: '#111' }}>Let’s get started</h2>
                <p style={{ fontSize: '13px', color: '#888', margin: '0 0 28px 0' }}>Please log in or sign up to continue</p>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ position: 'relative' }}>
                        <input
                            type="email"
                            placeholder="Your Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{
                                width: '100%',
                                padding: '14px 16px',
                                borderRadius: '12px',
                                border: '1px solid #ECECEC',
                                backgroundColor: '#FAFAFA',
                                fontSize: '14px',
                                outline: 'none',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div>
                        <input
                            type="password"
                            placeholder="Your Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{
                                width: '100%',
                                padding: '14px 16px',
                                borderRadius: '12px',
                                border: '1px solid #ECECEC',
                                backgroundColor: '#FAFAFA',
                                fontSize: '14px',
                                outline: 'none',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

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
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p style={{ marginTop: '24px', fontSize: '13px', color: '#777' }}>
                    Don’t have an account?{' '}
                    <button
                        type="button"
                        onClick={onSwitchToRegister}
                        style={{ background: 'none', border: 'none', color: '#F2542D', fontWeight: '600', cursor: 'pointer' }}
                    >
                        Sign Up
                    </button>
                </p>
            </div>
        </div>
    );
};

export default LoginForm;