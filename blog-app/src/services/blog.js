// Blog Service

const MOCK_POSTS = [
    {
        id: 1,
        title: "The Art of Minimalist Living",
        excerpt: "Discover how stripping away the excess can lead to a more meaningful and focused existence in the digital age.",
        author: "Elena Vance",
        date: "March 12, 2024",
        category: "Lifestyle",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 2,
        title: "The Architecture of Tomorrow",
        excerpt: "Exploring how sustainable materials and AI-driven design are reshaping our urban landscapes.",
        author: "Marcus Aurelius",
        date: "March 10, 2024",
        category: "Design",
        readTime: "8 min read",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 3,
        title: "Quantum Computing: A New Frontier",
        excerpt: "A deep dive into the world of qubits and how they're set to revolutionize everything from security to medicine.",
        author: "Sarah Chen",
        date: "March 08, 2024",
        category: "Technology",
        readTime: "12 min read",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
    }
];

export const blogService = {
    getPosts: async () => {
        // Mock API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        return MOCK_POSTS;
    },

    getPostById: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return MOCK_POSTS.find(p => p.id === parseInt(id));
    },

    createPost: async (postData) => {
        await new Promise(resolve => setTimeout(resolve, 1200));
        const newPost = {
            ...postData,
            id: Date.now(),
            date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
            readTime: '3 min read'
        };
        return newPost;
    }
};
