import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/AuthPages.css';
import api from '../api/axios'; // Use our axios instance

const LoginPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (!formData.email || !formData.password) {
            setError('Please fill in all fields');
            setLoading(false);
            return;
        }

        try {
            const response = await api.post('/auth/login', {
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            });

            const data = response.data;

            // Extract token and user data
            const token = data.token || data.data?.token;
            const user = data.user || data.data?.user || {};

            if (!token) {
                throw new Error('No authentication token received');
            }

            // Store ALL required authentication data
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userEmail', user.email || formData.email);
            localStorage.setItem('userName', user.name || user.username || 'User');

            // Store email for "Remember me"
            if (formData.rememberMe) {
                localStorage.setItem('rememberedEmail', formData.email);
                localStorage.setItem('rememberMe', 'true');
            } else {
                localStorage.removeItem('rememberedEmail');
                localStorage.removeItem('rememberMe');
            }

            console.log('✅ Login successful!');

            // Navigate to home
            setTimeout(() => {
                navigate('/', { replace: true });
            }, 100);

        } catch (err) {
            console.error('❌ Login error:', err);
            setError(err.response?.data?.msg || err.response?.data?.message || err.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGuestLogin = async () => {
        setLoading(true);
        setError('');

        try {
            // If guest login endpoint exists:
            try {
                const response = await api.post('/auth/guest');
                // Handle response similar to regular login
                const data = response.data;
                const token = data.token;
                if (token) localStorage.setItem('token', token);
            } catch (e) {
                console.warn("Guest login API failed or does not exist, simulating guest access");
                // Simulate guest token/access if API fails or doesn't exist
                localStorage.setItem('token', 'guest-token-simulation');
            }

            localStorage.setItem('user', JSON.stringify({
                name: 'Guest User',
                email: 'guest@moviemaster.com',
                isGuest: true
            }));
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('isGuest', 'true');
            localStorage.setItem('userName', 'Guest User');

            console.log('✅ Guest login successful!');

            setTimeout(() => {
                navigate('/', { replace: true });
            }, 100);

        } catch (err) {
            console.error('❌ Guest login error:', err);
            setError(err.message || 'Guest login is currently unavailable.');
        } finally {
            setLoading(false);
        }
    };

    // Check if already authenticated
    useEffect(() => {
        const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
        if (isAuthenticated) {
            console.log('Already authenticated, redirecting to home');
            navigate('/');
            return;
        }

        // Pre-fill remembered email
        const rememberedEmail = localStorage.getItem('rememberedEmail');
        if (rememberedEmail) {
            setFormData(prev => ({
                ...prev,
                email: rememberedEmail,
                rememberMe: true
            }));
        }
    }, [navigate]);

    return (
        <div className="auth-page">
            <div className="auth-background">
                <div className="movie-overlay"></div>
                <div className="featured-movie">
                    <h2 className="featured-title">Welcome to MovieMaster</h2>
                </div>
            </div>

            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <Link to="/" className="logo">
                            <span className="logo-icon">🎬</span>
                            <span className="logo-text">THEMOVIEBOX</span>
                        </Link>
                        <h1 className="auth-title">Welcome Back</h1>
                        <p className="auth-subtitle">Sign in to access your movie collection</p>
                    </div>

                    {error && (
                        <div className="auth-error">
                            ⚠️ {error}
                        </div>
                    )}

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                                disabled={loading}
                                autoComplete="email"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                                disabled={loading}
                                autoComplete="current-password"
                            />
                            <Link to="/forgot-password" className="forgot-password">
                                Forgot password?
                            </Link>
                        </div>

                        <div className="form-options">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                                <span>Remember me</span>
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="auth-btn primary"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner"></span>
                                    Signing In...
                                </>
                            ) : (
                                'SIGN IN'
                            )}
                        </button>

                        <div className="auth-divider">
                            <span>or</span>
                        </div>

                        <button
                            type="button"
                            className="auth-btn secondary"
                            onClick={handleGuestLogin}
                            disabled={loading}
                        >
                            🎬 {loading ? 'Logging in as Guest...' : 'Continue as Guest'}
                        </button>

                        <div className="auth-footer">
                            <p>
                                Don't have an account?{' '}
                                <Link to="/register" className="auth-link">
                                    Sign up now
                                </Link>
                            </p>
                        </div>
                    </form>

                    <div className="quick-stats">
                        <div className="stat-item">
                            <span className="stat-icon">🎬</span>
                            <div className="stat-content">
                                <span className="stat-number">10,000+</span>
                                <span className="stat-label">Movies</span>
                            </div>
                        </div>
                        <div className="stat-item">
                            <span className="stat-icon">⭐</span>
                            <div className="stat-content">
                                <span className="stat-number">4.8</span>
                                <span className="stat-label">Avg Rating</span>
                            </div>
                        </div>
                        <div className="stat-item">
                            <span className="stat-icon">👥</span>
                            <div className="stat-content">
                                <span className="stat-number">50K+</span>
                                <span className="stat-label">Users</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
