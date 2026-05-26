import React, { useState, useEffect } from 'react';
import { blogService } from '../services/blog';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            const data = await blogService.getPosts();
            setPosts(data);
            setLoading(false);
        };
        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div style={styles.loadingContainer}>
                <div style={styles.loader}></div>
                <p style={{ color: 'var(--text-secondary)' }}>Curating stories...</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <header style={styles.hero}>
                <h1 className="gradient-text" style={styles.heroTitle}>A Canvas for Your Thoughts</h1>
                <p style={styles.heroSubtitle}>Explore the latest insights from our community of writers.</p>
            </header>

            <div style={styles.grid}>
                {posts.map(post => (
                    <article key={post.id} className="glass-panel" style={styles.card}>
                        <div style={styles.imageContainer}>
                            <img src={post.image} alt={post.title} style={styles.image} />
                            <span style={styles.category}>{post.category}</span>
                        </div>
                        <div style={styles.content}>
                            <div style={styles.meta}>
                                <span>{post.date}</span>
                                <span>•</span>
                                <span>{post.readTime}</span>
                            </div>
                            <h2 style={styles.postTitle}>{post.title}</h2>
                            <p style={styles.excerpt}>{post.excerpt}</p>
                            <div style={styles.footer}>
                                <span style={styles.author}>{post.author}</span>
                                <a href="#" className="gradient-text" style={styles.readMore}>Read Story →</a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: 'var(--space-xl) var(--space-md)',
        animation: 'fadeIn var(--transition-smooth)',
    },
    hero: {
        textAlign: 'center',
        marginBottom: 'var(--space-xl)',
    },
    heroTitle: {
        fontSize: '3.5rem',
        marginBottom: 'var(--space-sm)',
    },
    heroSubtitle: {
        color: 'var(--text-secondary)',
        fontSize: '1.2rem',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: 'var(--space-lg)',
    },
    card: {
        overflow: 'hidden',
        transition: 'var(--transition-smooth)',
        cursor: 'pointer',
        '&:hover': {
            transform: 'translateY(-10px)',
        }
    },
    imageContainer: {
        position: 'relative',
        height: '240px',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    category: {
        position: 'absolute',
        top: 'var(--space-md)',
        left: 'var(--space-md)',
        background: 'var(--primary)',
        color: 'white',
        padding: '4px 12px',
        borderRadius: 'var(--radius-sm)',
        fontSize: '0.75rem',
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    content: {
        padding: 'var(--space-lg)',
    },
    meta: {
        display: 'flex',
        gap: 'var(--space-sm)',
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
        marginBottom: 'var(--space-xs)',
    },
    postTitle: {
        fontSize: '1.5rem',
        marginBottom: 'var(--space-sm)',
        lineHeight: '1.3',
    },
    excerpt: {
        color: 'var(--text-secondary)',
        fontSize: '0.95rem',
        marginBottom: 'var(--space-lg)',
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
    },
    footer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 'var(--space-md)',
        borderTop: '1px solid var(--glass-border)',
    },
    author: {
        fontSize: '0.9rem',
        fontWeight: '600',
        color: 'var(--text-primary)',
    },
    readMore: {
        fontSize: '0.9rem',
        fontWeight: '700',
        textDecoration: 'none',
    },
    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh',
        gap: 'var(--space-md)',
    },
    loader: {
        width: '40px',
        height: '40px',
        border: '3px solid var(--glass-border)',
        borderTop: '3px solid var(--primary)',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
    }
};

// Add global animation for loader if needed, but for now we'll stick to this
export default Home;
