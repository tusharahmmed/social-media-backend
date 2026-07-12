import express from 'express';
import { AuthRoutes } from '../modules/auth/auth.route';
import { CommentRoutes } from '../modules/comment/comment.route';
import { PostRoutes } from '../modules/post/post.route';

const router = express.Router();

const moduleRoutes = [
  {
    path: '/auth',
    route: AuthRoutes,
  },
  {
    path: '/posts',
    route: PostRoutes,
  },
  {
    path: '/comments',
    route: CommentRoutes,
  },
];

moduleRoutes.forEach(module => router.use(module.path, module.route));
export const applicationRoutes = router;
