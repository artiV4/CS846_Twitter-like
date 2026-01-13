declare namespace Express {
  interface User {
    id: number;
    username: string;
    email?: string;
    [key: string]: any;
  }

  interface Request {
    user?: User;
  }
}

export type Reply = {
  id: number;
  content: string;
  userId: number;
  createdAt?: string;
};

export type Post = {
  id: number;
  content: string;
  userId: number;
  likes: number;
  replies: Reply[];
  createdAt?: string;
};

export type User = {
  id: number;
  username: string;
  email?: string;
};