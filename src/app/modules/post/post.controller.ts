/* eslint-disable @typescript-eslint/no-explicit-any */
import httpStatus from 'http-status';
import { PAGINATION_FIELDS } from '../../../constants/pagination';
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

const getAllPosts = catchAsync(async (req, res) => {
  const options = pickFields(req.query, PAGINATION_FIELDS);
  const user = req.user as any;

  const result = await PostService.getAllPosts(options, user.id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Posts retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});

const getMyPosts = catchAsync(async (req, res) => {
  const options = pickFields(req.query, PAGINATION_FIELDS);
  const user = req.user as any;

  const result = await PostService.getMyPosts(options, user.id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Posts retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});

const toggleLikeOnPost = catchAsync(async (req, res) => {
  const { post_id } = req.params;
  const user = req.user as any;

  const result = await PostService.toggleLikeOnPost(post_id as string, user.id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: result.message,
    data: result.data,
  });
});

const getAllReactors = catchAsync(async (req, res) => {
  const options = pickFields(req.query, PAGINATION_FIELDS);
  const { post_id } = req.params;
  const user = req.user as any;

  const result = await PostService.getAllReactors(
    options,
    post_id as string,
    user.id,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Reactors retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});

export const PostController = {
  createPost,
  getAllPosts,
  getMyPosts,
  toggleLikeOnPost,
  getAllReactors,
};
