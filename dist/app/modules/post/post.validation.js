import z from 'zod';
import { POST_MODE_TYPE } from '../../../generated/prisma/enums.js';
const createPost = z.object({
    body: z.object({
        title: z.string({ message: 'Title is required' }),
        mode: z.enum(POST_MODE_TYPE).optional(),
        author_id: z.uuid({ message: 'author_id is required' }),
    }),
});
export const PostValidation = {
    createPost,
};
