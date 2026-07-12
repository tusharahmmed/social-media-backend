import multer from 'multer';
import path from 'node:path';
import { v2 as cloudinary, type ConfigOptions } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import type {
  CloudinaryParams,
  ICloudinaryResponse,
  IUploadFile,
} from '../interfaces/file';
import config from '../config';

cloudinary.config({
  cloud_name: config.cloudinary.cloudName,
  api_key: config.cloudinary.apiKey,
  api_secret: config.cloudinary.apiSecret,
  secure: true,
} as ConfigOptions);

const params: CloudinaryParams = {
  folder: 'social-media',
  unique_filename: true,
  allowed_formats: ['jpg', 'png', 'jpeg', 'gif'],

  // transformation: [{ width: 500, height: 500, crop: 'limit' }],
};

const cloudinaryStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: params,
});

const multerUpload = multer({
  storage: cloudinaryStorage,
  // storage: multerStorage,
  // dest: './uploads',

  fileFilter: function (req, file, cb) {
    const filetypes = /jpeg|jpg|png|gif/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(
      path.extname(file.originalname).toLowerCase(),
    );
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(
      new Error(
        `Error: File upload only supports the following filetypes - ${filetypes}`,
      ),
    );
  },
  limits: { fileSize: 1024 * 1024 * 5 },
});

const uploadToCloudinary = async (
  file: IUploadFile,
): Promise<ICloudinaryResponse | undefined> => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      file.path,
      (error: Error, result: ICloudinaryResponse) => {
        if (error) {
          console.log(error);
          reject(error);
        } else {
          resolve(result);
        }
      },
    );
  });
};

export const FileUploadHelper = {
  multerUpload,
  uploadToCloudinary,
};
