import { Router } from 'express';
import { FileUploadHelper } from '../../../helpers/FileUploadHelper';
import auth from '../../middlewares/auth';
import validateFormDataRequest from '../../middlewares/validateFormDataRequest';
import { PostController } from './post.controller';
import { PostValidation } from './post.validation';

const router = Router();

router.post(
  '/create-new',
  auth(),
  FileUploadHelper.multerUpload.single('file'),
  validateFormDataRequest(PostValidation.createPost),
  PostController.createPost,
);

router.post('/toggle-like/:post_id', auth(), PostController.toggleLikeOnPost);

router.get('/reacts/:post_id', auth(), PostController.getAllReactors);

router.get('/my-posts', auth(), PostController.getMyPosts);

router.get('/', auth(), PostController.getAllPosts);

export const PostRoutes = router;
