import React from 'react';

const Navbar = ({ user, onLogout }) => {
    return (
        <nav className="glass-panel" style={styles.navbar}>
            <div style={styles.container}>
                <div style={styles.logo}>
                    <span className="gradient-text" style={styles.logoText}>MydAY</span>
                </div>

                <div style={styles.navLinks}>
                    <a href="#" style={styles.link}>Explore</a>
                    {user ? (
                        <>
                            <a href="#" style={styles.link}>My Posts</a>
                            <button className="btn-primary" style={styles.createBtn}>New Post</button>
                            <div style={styles.userSection}>
                                <span style={styles.userName}>{user.name}</span>
                                <button onClick={onLogout} style={styles.logoutBtn}>Logout</button>
                            </div>
                        </>
                    ) : (
                        <button className="btn-primary" style={styles.loginBtn}>Sign In</button>
                    )}
                </div>
            </div>
        </nav>
    );
};

const styles = {
    navbar: {
        position: 'sticky',
        top: 'var(--space-md)',
        zIndex: 1000,
        margin: 'var(--space-md) auto',
        width: 'calc(100% - 2 * var(--space-md)) transition',
        maxWidth: '1200px',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-sm) var(--space-xl)',
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logoText: {
        fontSize: '1.5rem',
        fontWeight: '900',
        letterSpacing: '1px',
    },
    navLinks: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-lg)',
    },
    link: {
        color: 'var(--text-secondary)',
        fontWeight: '500',
        fontSize: '0.95rem',
    },
    userSection: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-md)',
        borderLeft: '1px solid var(--glass-border)',
        paddingLeft: 'var(--space-lg)',
    },
    userName: {
        fontSize: '0.9rem',
        fontWeight: '600',
        color: 'var(--text-primary)',
    },
    logoutBtn: {
        background: 'transparent',
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
        padding: 'var(--space-xs) var(--space-sm)',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--glass-border)',
    },
    createBtn: {
        padding: 'var(--space-xs) var(--space-md)',
        fontSize: '0.9rem',
    },
    loginBtn: {
        padding: 'var(--space-xs) var(--space-md)',
        fontSize: '0.9rem',
    }
};

export default Navbar;
