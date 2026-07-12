import type { Comment } from '../../../generated/prisma/client';

export type CommentWithUser = Comment & {
  user: { id: string; first_name: string; last_name: string };
  replies?: CommentWithUser[];
};
