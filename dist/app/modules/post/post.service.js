/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError.js';
import { FileUploadHelper } from '../../../helpers/FileUploadHelper.js';
import { paginationHelpers } from '../../../helpers/paginationHelper.js';
import prisma from '../../../shared/prisma.js';
const createPost = async (payload, file, user_id) => {
    // validation
    const user = await prisma.user.findUnique({ where: { id: user_id } });
    if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist!');
    }
    if (user_id !== payload.author_id) {
        throw new ApiError(httpStatus.FORBIDDEN, 'Forbidden');
    }
    // file transfer
    let file_url = '';
    try {
        if (file) {
            const cloudanary_response = (await FileUploadHelper.uploadToCloudinary(file));
            file_url = cloudanary_response?.url;
        }
    }
    catch (error) {
        throw new ApiError(httpStatus.SERVICE_UNAVAILABLE, 'Image upload faild');
    }
    // insert data
    const result = await prisma.post.create({
        data: {
            ...payload,
            thumbnail: file_url,
        },
    });
    return result;
};
const getAllPosts = async (options, 
// filters: IProductFilters,
requestedUserId) => {
    // paginatin
    const { page, limit, skip } = paginationHelpers.calculatePagination(options);
    const result = await prisma.post.findMany({
        where: {
            mode: 'public',
        },
        //pagination
        orderBy: {
            created_at: 'desc',
        },
        skip,
        take: limit,
        include: {
            author: {
                select: { id: true, first_name: true, last_name: true },
            },
            post_reactions: {
                where: { user_id: requestedUserId },
                select: {
                    reacted_user: {
                        select: { id: true, first_name: true, last_name: true },
                    },
                },
            },
            _count: {
                select: { post_reactions: true, comments: true },
            },
        },
    });
    const total = await prisma.post.count({ where: { mode: 'public' } });
    return {
        meta: {
            total,
            page,
            limit,
        },
        data: result,
    };
};
const getMyPosts = async (options, userId) => {
    // paginatin
    const { page, limit, skip } = paginationHelpers.calculatePagination(options);
    const result = await prisma.post.findMany({
        where: {
            author_id: userId,
        },
        //pagination
        orderBy: {
            created_at: 'desc',
        },
        skip,
        take: limit,
        include: {
            author: {
                select: { id: true, first_name: true, last_name: true },
            },
            post_reactions: {
                take: 5,
                select: {
                    reacted_user: {
                        select: { id: true, first_name: true, last_name: true },
                    },
                },
            },
            _count: {
                select: { post_reactions: true },
            },
        },
    });
    const total = await prisma.post.count({ where: { author_id: userId } });
    return {
        meta: {
            total,
            page,
            limit,
        },
        data: result,
    };
};
const toggleLikeOnPost = async (postId, userId) => {
    // transaction start
    const result = await prisma.$transaction(async (tx) => {
        const exist = await tx.postReaction.findFirst({
            where: {
                post_id: postId,
                user_id: userId,
            },
        });
        if (exist) {
            const deletedResult = await tx.postReaction.delete({
                where: {
                    user_id_post_id: {
                        user_id: userId,
                        post_id: postId,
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
            const insertedResult = await tx.postReaction.create({
                data: {
                    post_id: postId,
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
const getAllReactors = async (options, postId, userId) => {
    const { page, limit, skip } = paginationHelpers.calculatePagination(options);
    // validate
    const exist = await prisma.post.findUnique({
        where: {
            id: postId,
        },
    });
    if (!exist) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Comment not found');
    }
    if (exist.author_id !== userId) {
        throw new ApiError(httpStatus.FORBIDDEN, "You don't have access to see this");
    }
    const result = await prisma.postReaction.findMany({
        where: {
            post_id: postId,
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
    const total = await prisma.postReaction.count({
        where: { post_id: postId },
    });
    return {
        meta: { total, page, limit },
        data: result,
    };
};
export const PostService = {
    createPost,
    getAllPosts,
    getMyPosts,
    toggleLikeOnPost,
    getAllReactors,
};
