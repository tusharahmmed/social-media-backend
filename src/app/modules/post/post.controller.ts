/* eslint-disable @typescript-eslint/no-explicit-any */
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { pickFields } from '../../../shared/utils';
import { PostService } from './post.service';

const createPost = catchAsync(async (req, res) => {
  const user = req.user as any;
  const payload = pickFields(req.body, ['title', 'mode', 'author_id']);
  const file = req?.file as any;

  const result = await PostService.createPost(payload, file, user.id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Post created successfully',
    data: result,
  });
});

export const PostController = {
  createPost,
};
