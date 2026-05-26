// Authentication Service

const AUTH_KEY = 'blog_app_auth_data';

export const authService = {
    login: async (email, password) => {
        // Mock API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock successful login
        if (email && password) {
            const userData = {
                id: 'u1',
                email,
                name: email.split('@')[0],
                token: 'mock-jwt-token-' + Date.now()
            };
            localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
            return userData;
        }
        throw new Error('Invalid credentials');
    },

    register: async (name, email, password) => {
        await new Promise(resolve => setTimeout(resolve, 1000));

        const userData = {
            id: 'u' + Math.random().toString(36).substr(2, 9),
            email,
            name,
            token: 'mock-jwt-token-' + Date.now()
        };
        localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
        return userData;
    },

    logout: () => {
        localStorage.removeItem(AUTH_KEY);
    },

    getCurrentUser: () => {
        const data = localStorage.getItem(AUTH_KEY);
        return data ? JSON.parse(data) : null;
    },

    isAuthenticated: () => {
        return !!localStorage.getItem(AUTH_KEY);
    }
};
