import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

interface User {
    id: string;
    username: string;
    // add other user fields as needed
}

interface Post {
    id: string;
    content: string;
    likes: string[]; // array of userIds or similar
    // add other post fields as needed
}

const Profile = () => {
    const { userId } = useParams();
    const [user, setUser] = useState<User | null>(null);
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await axios.get<User>(`/api/users/${userId}`);
                setUser(response.data);
                const postsResponse = await axios.get<Post[]>(`/api/posts?userId=${userId}`);
                setPosts(postsResponse.data);
            } catch (error) {
                console.error('Error fetching user profile:', error);
            }
        };

        fetchUserProfile();
    }, [userId]);

    if (!user) {
        return <div>Loading...</div>;
    }

    return (
        <div className="profile">
            <h1>{user.username}'s Profile</h1>
            <h2>Posts:</h2>
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <p>{post.content}</p>
                        <p>Likes: {post.likes.length}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Profile;