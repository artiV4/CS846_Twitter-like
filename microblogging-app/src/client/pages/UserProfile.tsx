import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Profile from '../components/Profile';

type User = {
    id: string;
    username: string;
    // add other user fields as needed
};

type Post = {
    id: string;
    content: string;
    likes: any[]; // change to specific type if known
};

const UserProfile: React.FC = () => {
    const { userId } = useParams<{ userId: string }>();
    const [user, setUser] = useState<User | null>(null);
    const [posts, setPosts] = useState<Post[]>([]);
    const ProfileComponent = Profile as React.ComponentType<{ user: User }>;

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const userResponse = await axios.get<User>(`/api/users/${userId}`);
                setUser(userResponse.data);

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
        <>
            <ProfileComponent user={user} />
            <h2>{user.username}'s Posts</h2>
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <div>{post.content}</div>
                        <div>Likes: {post.likes.length}</div>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default UserProfile;