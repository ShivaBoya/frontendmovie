import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Legacy UI Components
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import GenresPage from './pages/GenresPage';
import AddMoviePage from './pages/AddMoviePage'; // Keep the new AddMoviePage as it's useful

// Styles
import './styles/HomePage.css';
import './styles/BrowsePage.css';
import './styles/AuthPages.css';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

// Public Route Wrapper (redirects to home if already logged in)
const PublicRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    if (token) {
        return <Navigate to="/" replace />;
    }
    return children;
};

function App() {
    return (
        <Router>
            <Toaster position="top-right" toastOptions={{
                style: {
                    background: '#222',
                    color: '#fff',
                    border: '1px solid #444'
                },
                success: {
                    iconTheme: {
                        primary: '#4caf50',
                        secondary: '#fff',
                    },
                },
                error: {
                    iconTheme: {
                        primary: '#f44336',
                        secondary: '#fff',
                    },
                },
            }} />

            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={
                    <PublicRoute>
                        <LoginPage />
                    </PublicRoute>
                } />
                <Route path="/register" element={
                    <PublicRoute>
                        <RegisterPage />
                    </PublicRoute>
                } />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

                {/* Protected Routes */}
                <Route path="/" element={
                    <ProtectedRoute>
                        <HomePage />
                    </ProtectedRoute>
                } />
                <Route path="/browse" element={
                    <ProtectedRoute>
                        <BrowsePage />
                    </ProtectedRoute>
                } />
                <Route path="/genres" element={
                    <ProtectedRoute>
                        <GenresPage />
                    </ProtectedRoute>
                } />
                <Route path="/add-movie" element={
                    <ProtectedRoute>
                        <AddMoviePage />
                    </ProtectedRoute>
                } />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
