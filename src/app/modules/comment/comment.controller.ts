/* eslint-disable @typescript-eslint/no-explicit-any */
import httpStatus from 'http-status';
import { PAGINATION_FIELDS } from '../../../constants/pagination';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { pickFields } from '../../../shared/utils';
import { CommentService } from './comment.service';

const createComment = catchAsync(async (req, res) => {
  const user = req.user as any;
  const payload = pickFields(req.body, [
    'user_id',
    'post_id',
    'parent_id',
    'message',
  ]);

  const result = await CommentService.createComment(payload, user.id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Comment created successfully',
    data: result,
  });
});

const getAllCommentByPostId = catchAsync(async (req, res) => {
  const options = pickFields(req.query, PAGINATION_FIELDS);
  const { post_id } = req.params;
  const user = req.user as any;

  const result = await CommentService.getAllCommentByPostId(
    options,
    post_id as string,
    user.id,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Comments retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});

const toggleLikeOnComment = catchAsync(async (req, res) => {
  const { comment_id } = req.params;
  const user = req.user as any;

  const result = await CommentService.toggleLikeOnComment(
    comment_id as string,
    user.id,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: result.message,
    data: result.data,
  });
});

const getAllReactors = catchAsync(async (req, res) => {
  const options = pickFields(req.query, PAGINATION_FIELDS);
  const { comment_id } = req.params;
  const user = req.user as any;

  const result = await CommentService.getAllReactors(
    options,
    comment_id as string,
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

export const CommentController = {
  createComment,
  getAllCommentByPostId,
  toggleLikeOnComment,
  getAllReactors,
};
