import React, { useEffect, useState } from 'react';
import Feed from '../components/Feed';

const Home = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('/api/posts');
                const data = await response.json();
                setPosts(data);
            } catch (error) {
                console.error('Error fetching posts:', error);
            }
        };

        fetchPosts();
    }, []);

    return (
        <div className="home">
            <h1>Microblogging Feed</h1>
            <Feed posts={posts} />
        </div>
    );
};

export default Home;