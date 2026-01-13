import { Post } from '../models/post';
import { User } from '../models/user';

const posts: Post[] = [];

export const createPost = (content: string, userId: string): Post => {
    const newPost: Post = {
        id: String(posts.length + 1),
        content,
        userId,
        likes: 0,
        replies: []
    };
    posts.push(newPost);
    return newPost;
};

export const likePost = (postId: string): Post | null => {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.likes += 1;
        return post;
    }
    return null;
};

export const replyToPost = (postId: string, replyContent: string, userId: string): Post | null => {
    const post = posts.find(p => p.id === postId);
    if (post) {
        const reply = {
            id: String(post.replies.length + 1),
            content: replyContent,
            userId
        };
        post.replies.push(reply);
        return post;
    }
    return null;
};

export const getPosts = (): Post[] => {
    return posts;
};