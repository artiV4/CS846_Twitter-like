import { Router } from 'express';
import PostsController from '../controllers/postsController';
import * as PostServiceModule from '../services/postService';

const router = Router();

// locate exported service class (support default or named export)
const PostServiceClass = (PostServiceModule as any).PostService ?? (PostServiceModule as any).default ?? (PostServiceModule as any).postService;
if (!PostServiceClass) {
  throw new Error('Cannot find PostService export in ../services/postService. Open that file and export the service class as `export class PostService {}` or `export default class PostService {}`.');
}
const postService = new PostServiceClass();
const postsController = new PostsController(postService);

// use the controller methods that actually exist
router.get('/', postsController.getPosts.bind(postsController));
router.post('/', postsController.createPost?.bind(postsController) ?? ((req, res) => res.sendStatus(501)));
router.post('/:id/like', postsController.likePost?.bind(postsController) ?? ((req, res) => res.sendStatus(501)));
router.post('/:id/reply', postsController.replyToPost?.bind(postsController) ?? ((req, res) => res.sendStatus(501)));

export default router;