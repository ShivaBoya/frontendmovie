import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/AuthPages.css';
import api from '../api/axios';

const ForgotPasswordPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        if (!formData.email) {
            setError('Please enter your email address');
            setLoading(false);
            return;
        }

        try {
            await api.post('/auth/forgot-password', {
                email: formData.email.trim().toLowerCase(),
            });

            setSuccess(`Password reset instructions have been sent to ${formData.email}. Please check your email.`);
            setFormData({ email: '' });

            setTimeout(() => {
                navigate('/login');
            }, 5000);

        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to send reset email. It might not be implemented on server yet.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-background">
                <div className="movie-overlay"></div>
                <div className="featured-movie">
                    <h2 className="featured-title">BACK TO THE FUTURE</h2>
                    <div className="movie-meta">
                        <span>Sci-Fi • Adventure • Comedy</span>
                    </div>
                </div>
            </div>

            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <Link to="/" className="logo">
                            <span className="logo-icon">🎬</span>
                            <span className="logo-text">THEMOVIEBOX</span>
                        </Link>
                        <h1 className="auth-title">Reset Your Password</h1>
                        <p className="auth-subtitle">Enter your email to receive reset instructions</p>
                    </div>

                    {error && (
                        <div className="auth-error">
                            ⚠️ {error}
                        </div>
                    )}

                    {success && (
                        <div className="auth-success">
                            ✅ {success}
                            <p className="redirect-text">You will be redirected to login in 5 seconds...</p>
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
                                placeholder="Enter your registered email"
                                required
                                disabled={loading || success}
                                autoComplete="email"
                            />
                            <p className="form-help">
                                We'll send you a link to reset your password (if implemented on backend)
                            </p>
                        </div>

                        <button
                            type="submit"
                            className="auth-btn primary"
                            disabled={loading || success}
                        >
                            {loading ? 'Sending...' : 'SEND RESET LINK'}
                        </button>

                        <div className="auth-footer">
                            <p>
                                Remember your password?{' '}
                                <Link to="/login" className="auth-link">
                                    Back to Login
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
