import type { Request, Response } from 'express';

export default class PostsController {
  private postService: any;

  constructor(postService: any) {
    this.postService = postService;
  }

  async createPost(req: Request, res: Response) {
    try {
      const { content } = req.body;
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const newPost = await this.postService.createPost(content, userId);
      return res.status(201).json(newPost);
    } catch (err) {
      return res.status(500).json({ message: 'Error creating post', error: String(err) });
    }
  }

  async likePost(req: Request, res: Response) {
    try {
      const postId = req.params.id;
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const updated = await this.postService.likePost(postId, userId);
      return res.status(200).json(updated);
    } catch (err) {
      return res.status(500).json({ message: 'Error liking post', error: String(err) });
    }
  }

  async replyToPost(req: Request, res: Response) {
    try {
      const postId = req.params.id;
      const { content } = req.body;
      const userId = (req as any).user?.id;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const reply = await this.postService.replyToPost(postId, content, userId);
      return res.status(201).json(reply);
    } catch (err) {
      return res.status(500).json({ message: 'Error replying to post', error: String(err) });
    }
  }

  async getPosts(_req: Request, res: Response) {
    try {
      const posts = await this.postService.getAllPosts();
      return res.status(200).json(posts);
    } catch (err) {
      return res.status(500).json({ message: 'Error fetching posts', error: String(err) });
    }
  }
}