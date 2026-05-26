import React, { useState } from 'react';
import { authService } from '../services/auth';

const Auth = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            let user;
            if (isLogin) {
                user = await authService.login(formData.email, formData.password);
            } else {
                user = await authService.register(formData.name, formData.email, formData.password);
            }
            onLogin(user);
        } catch (err) {
            setError(err.message || 'An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div style={styles.container}>
            <div className="glass-panel" style={styles.card}>
                <h2 className="gradient-text" style={styles.title}>
                    {isLogin ? 'Welcome Back' : 'Join the Story'}
                </h2>
                <p style={styles.subtitle}>
                    {isLogin ? 'Sign in to continue your creative journey' : 'Create an account and start sharing today'}
                </p>

                <form onSubmit={handleSubmit} style={styles.form}>
                    {!isLogin && (
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Full Name</label>
                            <input
                                className="input-field"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required={!isLogin}
                                placeholder="Alex Mercer"
                            />
                        </div>
                    )}

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            className="input-field"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="alex@example.com"
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            className="input-field"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                        />
                    </div>

                    {error && <p style={styles.error}>{error}</p>}

                    <button className="btn-primary" type="submit" disabled={loading} style={styles.submitBtn}>
                        {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <div style={styles.footer}>
                    <p style={styles.footerText}>
                        {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                        <span
                            style={styles.toggleLink}
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? 'Sign Up' : 'Log In'}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh',
        padding: 'var(--space-md)',
    },
    card: {
        width: '100%',
        maxWidth: '450px',
        padding: 'var(--space-xl)',
        animation: 'fadeIn var(--transition-smooth)',
    },
    title: {
        fontSize: '2rem',
        textAlign: 'center',
        marginBottom: 'var(--space-xs)',
    },
    subtitle: {
        textAlign: 'center',
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
        marginBottom: 'var(--space-xl)',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-md)',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-xs)',
    },
    label: {
        fontSize: '0.85rem',
        fontWeight: '600',
        color: 'var(--text-secondary)',
    },
    submitBtn: {
        marginTop: 'var(--space-md)',
        width: '100%',
        padding: 'var(--space-md)',
        fontSize: '1rem',
    },
    error: {
        color: '#ff4d4d',
        fontSize: '0.85rem',
        textAlign: 'center',
        marginTop: 'var(--space-xs)',
    },
    footer: {
        marginTop: 'var(--space-xl)',
        textAlign: 'center',
    },
    footerText: {
        fontSize: '0.9rem',
        color: 'var(--text-secondary)',
    },
    toggleLink: {
        color: 'var(--primary)',
        fontWeight: '600',
        cursor: 'pointer',
        borderBottom: '1px solid transparent',
        transition: 'var(--transition-fast)',
    },
};

export default Auth;
