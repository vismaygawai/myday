import React, { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Auth from './pages/Auth';
import Home from './pages/Home';
import { authService } from './services/auth';

function App() {
  const [user, setUser] = useState(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setInitialized(true);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
  };

  if (!initialized) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="animate-fade-in">
        {!user ? (
          <Auth onLogin={handleLogin} />
        ) : (
          <Home />
        )}
      </main>

      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            © 2026 MydAY. Built for the modern storyteller.
          </p>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  footer: {
    marginTop: 'var(--space-xl)',
    padding: 'var(--space-xl) var(--space-md)',
    borderTop: '1px solid var(--glass-border)',
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    textAlign: 'center',
  }
};

export default App;
