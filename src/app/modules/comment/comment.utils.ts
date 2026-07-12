import type { CommentWithUser } from './comment.interface';

export const buildCommentTree = (
  comments: CommentWithUser[],
): CommentWithUser[] => {
  const map = new Map<string, CommentWithUser>();
  const roots: CommentWithUser[] = [];

  comments.forEach(comment => {
    map.set(comment.id, { ...comment, replies: [] });
  });

  comments.forEach(comment => {
    const node = map.get(comment.id)!;
    if (comment.parent_id) {
      const parent = map.get(comment.parent_id);
      if (parent) {
        parent.replies!.push(node);
      } else {
        roots.push(node);
      }
    } else {
      roots.push(node);
    }
  });

  return roots;
};
