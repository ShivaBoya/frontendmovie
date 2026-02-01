import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import '../styles/AuthPages.css';
import api from '../api/axios';

const ResetPasswordPage = () => {
    const navigate = useNavigate();
    const { token } = useParams(); // Get token from URL
    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: ''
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

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            await api.post(`/auth/reset-password/${token}`, {
                password: formData.password
            });

            setSuccess('Password reset successfully!');

            setTimeout(() => {
                navigate('/login');
            }, 3000);

        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to reset password. Link may be expired.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-background">
                <div className="movie-overlay"></div>
                <div className="featured-movie">
                    <h2 className="featured-title">Secure Your Account</h2>
                </div>
            </div>

            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <Link to="/" className="logo">
                            <span className="logo-icon">🎬</span>
                            <span className="logo-text">THEMOVIEBOX</span>
                        </Link>
                        <h1 className="auth-title">Set New Password</h1>
                        <p className="auth-subtitle">Create a new secure password</p>
                    </div>

                    {error && (
                        <div className="auth-error">
                            ⚠️ {error}
                        </div>
                    )}

                    {success && (
                        <div className="auth-success">
                            ✅ {success}
                            <p className="redirect-text">Redirecting to login...</p>
                        </div>
                    )}

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="password">New Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter new password"
                                required
                                disabled={loading || success}
                                minLength="6"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm New Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm new password"
                                required
                                disabled={loading || success}
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-btn primary"
                            disabled={loading || success}
                        >
                            {loading ? 'Resetting...' : 'RESET PASSWORD'}
                        </button>

                        <div className="auth-footer">
                            <p>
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

export default ResetPasswordPage;
