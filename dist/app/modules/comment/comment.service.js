/* eslint-disable @typescript-eslint/no-explicit-any */
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError.js';
import { paginationHelpers } from '../../../helpers/paginationHelper.js';
import prisma from '../../../shared/prisma.js';
import { buildCommentTree } from './comment.utils.js';
const createComment = async (payload, user_id) => {
    // validation
    if (user_id !== payload.user_id) {
        throw new ApiError(httpStatus.FORBIDDEN, 'Forbidden');
    }
    const user = await prisma.user.findUnique({ where: { id: user_id } });
    if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist!');
    }
    // insert data
    const result = await prisma.comment.create({
        data: {
            ...payload,
        },
    });
    return result;
};
const getAllCommentByPostId = async (options, postId, requestedUserId) => {
    const { page, limit, skip } = paginationHelpers.calculatePagination(options);
    const allComments = await prisma.comment.findMany({
        where: {
            post_id: postId,
        },
        orderBy: {
            created_at: 'desc',
        },
        include: {
            user: {
                select: { id: true, first_name: true, last_name: true },
            },
            comment_reactions: {
                where: { user_id: requestedUserId },
                select: {
                    reacted_user: {
                        select: { id: true, first_name: true, last_name: true },
                    },
                },
            },
            _count: {
                select: { comment_reactions: true },
            },
        },
    });
    const tree = buildCommentTree(allComments);
    const result = tree.slice(skip, skip + limit);
    const total = tree.length;
    return {
        meta: { total, page, limit },
        data: result,
    };
};
const toggleLikeOnComment = async (commentId, userId) => {
    // transaction start
    const result = await prisma.$transaction(async (tx) => {
        const exist = await tx.commentReaction.findFirst({
            where: {
                comment_id: commentId,
                user_id: userId,
            },
        });
        if (exist) {
            const deletedResult = await tx.commentReaction.delete({
                where: {
                    user_id_comment_id: {
                        user_id: userId,
                        comment_id: commentId,
                    },
                },
                select: {
                    reacted_user: {
                        select: {
                            id: true,
                            first_name: true,
                            last_name: true,
                        },
                    },
                },
            });
            return { data: deletedResult, message: 'unreacted' };
        }
        else {
            const insertedResult = await tx.commentReaction.create({
                data: {
                    comment_id: commentId,
                    user_id: userId,
                },
                select: {
                    reacted_user: {
                        select: {
                            id: true,
                            first_name: true,
                            last_name: true,
                        },
                    },
                },
            });
            return { data: insertedResult, message: 'reacted' };
        }
    });
    // transaction end
    return result;
};
const getAllReactors = async (options, commentId, userId) => {
    const { page, limit, skip } = paginationHelpers.calculatePagination(options);
    // validate
    const exist = await prisma.comment.findUnique({
        where: {
            id: commentId,
        },
        include: {
            post: {
                select: {
                    author_id: true,
                },
            },
        },
    });
    if (!exist) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Comment not found');
    }
    if (exist.post.author_id !== userId) {
        throw new ApiError(httpStatus.FORBIDDEN, "You don't have access to see this");
    }
    const result = await prisma.commentReaction.findMany({
        where: {
            comment_id: commentId,
        },
        orderBy: {
            created_at: 'desc',
        },
        skip,
        take: limit,
        select: {
            created_at: true,
            reacted_user: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                },
            },
        },
    });
    const total = await prisma.commentReaction.count({
        where: { comment_id: commentId },
    });
    return {
        meta: { total, page, limit },
        data: result,
    };
};
export const CommentService = {
    createComment,
    getAllCommentByPostId,
    toggleLikeOnComment,
    getAllReactors,
};
