export interface Post {
    id: string;
    content: string;
    userId: string;
    likes: number;
    replies: Post[];
}

export class PostModel {
    constructor(public id: string, public content: string, public userId: string, public likes: number = 0, public replies: Post[] = []) {}

    like() {
        this.likes++;
    }

    reply(replyContent: string, userId: string): Post {
        const replyPost = new PostModel(this.generateId(), replyContent, userId);
        this.replies.push(replyPost);
        return replyPost;
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }
}