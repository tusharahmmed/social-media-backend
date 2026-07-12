import { Router } from 'express';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { CommentController } from './comment.controller';
import { CommentValidation } from './comment.validation';

const router = Router();

router.post(
  '/create-new',
  auth(),
  validateRequest(CommentValidation.createComment),
  CommentController.createComment,
);

router.post(
  '/toggle-like/:comment_id',
  auth(),
  CommentController.toggleLikeOnComment,
);

router.get('/reacts/:comment_id', auth(), CommentController.getAllReactors);

router.get('/:post_id', auth(), CommentController.getAllCommentByPostId);

export const CommentRoutes = router;
