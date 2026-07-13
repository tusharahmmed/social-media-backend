import z from 'zod';
const createComment = z.object({
    body: z.object({
        user_id: z.uuid({ message: 'user_id is required' }),
        post_id: z.uuid({ message: 'post_id is required' }),
        parent_id: z.uuid().optional(),
        message: z.string({ message: 'message is required' }),
    }),
});
export const CommentValidation = {
    createComment,
};
