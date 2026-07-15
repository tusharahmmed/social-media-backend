/* eslint-disable @typescript-eslint/no-explicit-any */
import httpStatus from 'http-status';
import { PAGINATION_FIELDS } from '../../../constants/pagination.js';
import catchAsync from '../../../shared/catchAsync.js';
import sendResponse from '../../../shared/sendResponse.js';
import { pickFields } from '../../../shared/utils.js';
import { CommentService } from './comment.service.js';
const createComment = catchAsync(async (req, res) => {
    const user = req.user;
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
    const user = req.user;
    const result = await CommentService.getAllCommentByPostId(options, post_id, user.id);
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
    const user = req.user;
    const result = await CommentService.toggleLikeOnComment(comment_id, user.id);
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
    const user = req.user;
    const result = await CommentService.getAllReactors(options, comment_id, user.id);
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
