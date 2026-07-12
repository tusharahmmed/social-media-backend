/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import type { Post } from '../../../generated/prisma/client';
import { FileUploadHelper } from '../../../helpers/FileUploadHelper';
import type {
  ICloudinaryResponse,
  IUploadFile,
} from '../../../interfaces/file';
import prisma from '../../../shared/prisma';

const createPost = async (
  payload: Partial<Post>,
  file: IUploadFile,
  user_id: string,
) => {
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
      const cloudanary_response = (await FileUploadHelper.uploadToCloudinary(
        file,
      )) as ICloudinaryResponse;
      file_url = cloudanary_response?.url;
    }
  } catch (error) {
    throw new ApiError(httpStatus.SERVICE_UNAVAILABLE, 'Image upload faild');
  }

  // insert data
  const result = await prisma.post.create({
    data: {
      ...payload,
      thumbnail: file_url,
    } as Post,
  });
  return result;
};

export const PostService = {
  createPost,
};
