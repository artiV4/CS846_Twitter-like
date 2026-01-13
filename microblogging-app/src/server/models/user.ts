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