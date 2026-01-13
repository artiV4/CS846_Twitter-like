export interface User {
    id: string;
    username: string;
    password: string;
    posts: Post[];
}

export interface Post {
    id: string;
    content: string;
    userId: string;
    likes: number;
    replies: Reply[];
}

export interface Reply {
    id: string;
    content: string;
    userId: string;
    postId: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}

export interface CreatePostRequest {
    content: string;
    userId: string;
}

export interface LikePostRequest {
    postId: string;
    userId: string;
}

export interface ReplyToPostRequest {
    content: string;
    postId: string;
    userId: string;
}