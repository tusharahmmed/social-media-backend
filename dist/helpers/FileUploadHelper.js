import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
// import { v2 as cloudinary } from 'cloudinary';
// import { CloudinaryStorage } from 'multer-storage-cloudinary';
// import { CloudinaryStorage } from 'multer-storage-cloudinary';
import httpStatus from 'http-status';
import { v4 as uuidv4 } from 'uuid';
import ApiError from '../errors/ApiError.js';
// cloudinary.config({
//   cloud_name: config.cloudinary.cloudName,
//   api_key: config.cloudinary.apiKey,
//   api_secret: config.cloudinary.apiSecret,
//   secure: true,
// });
// const params: CloudinaryParams = {
//   folder: 'pos',
//   unique_filename: true,
//   allowed_formats: ['jpg', 'png', 'jpeg', 'gif'],
//   // transformation: [{ width: 500, height: 500, crop: 'limit' }],
// };
// const cloudinaryStorage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: params,
// });
const UPLOAD_FOLDER = './uploads';
const multerStorage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, UPLOAD_FOLDER);
    },
    filename: (req, file, callback) => {
        const fileExt = path.extname(file.originalname);
        const fileName = file.originalname
            .replace(fileExt, '')
            .toLowerCase()
            .split(' ')
            .join('-') +
            '-' +
            uuidv4() +
            Date.now();
        callback(null, fileName + fileExt);
    },
});
const multerUpload = multer({
    // storage: cloudinaryStorage,
    storage: multerStorage,
    // dest: './uploads',
    fileFilter: function (req, file, cb) {
        const filetypes = /jpeg|jpg|png|gif/;
        const mimetype = filetypes.test(file.mimetype);
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        if (mimetype && extname) {
            return cb(null, true);
        }
        cb(new Error(`Error: File upload only supports the following filetypes - ${filetypes}`));
    },
    limits: { fileSize: 1024 * 1024 * 5 },
});
const uploadProduct = multerUpload.fields([
    { name: 'thumbnail', maxCount: 1 },
    { name: 'images', maxCount: 4 },
]);
// delete existing image
const deleteExistingImage = (url) => {
    const previousImagePath = path.join(process.cwd() + url);
    if (fs.existsSync(previousImagePath)) {
        fs.unlinkSync(previousImagePath);
        // console.log('image deleted');
    }
};
// const uploadToCloudinary = async (
//   file: IUploadFile
// ): Promise<ICloudinaryResponse | undefined> => {
//   return new Promise((resolve, reject) => {
//     cloudinary.uploader.upload(
//       file.path,
//       (error: Error, result: ICloudinaryResponse) => {
//         if (error) {
//           console.log(error);
//           reject(error);
//         } else {
//           resolve(result);
//         }
//       }
//     );
//   });
// };
// const destroyToCloudinary = async (
//   secureUrl: string
// ): Promise<ICloudinaryResponse | undefined> => {
//   return new Promise((resolve, reject) => {
//     const parts = secureUrl.split('/');
//     const public_id = parts[parts.length - 1].split('.')[0];
//     cloudinary.uploader.destroy(
//       public_id,
//       (error: Error, result: ICloudinaryResponse) => {
//         if (error) {
//           reject(error);
//         } else {
//           resolve(result);
//         }
//       }
//     );
//   });
// };
// const replaceImage = async (
//   existingSecureUrl: string,
//   newFile: IUploadFile
// ): Promise<ICloudinaryResponse | undefined> => {
//   try {
//     await destroyToCloudinary(existingSecureUrl);
//     return await uploadToCloudinary(newFile);
//   } catch (error) {
//     throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Image upload failed');
//   }
// };
// replace local image
export const replaceImage = (filePath, newFile) => {
    // if no previous file uploaded then return current file url
    if (!filePath) {
        return `/uploads/${newFile.filename}`;
    }
    const absolutePath = path.join(process.cwd(), filePath);
    return new Promise((resolve, reject) => {
        fs.access(absolutePath, fs.constants.F_OK, err => {
            // if file not exist then return url
            if (err) {
                return resolve(`/uploads/${newFile.filename}`);
            }
            else {
                // if file exist then delete existing and return url
                fs.unlink(absolutePath, err => {
                    if (err) {
                        return reject(new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Error deleting image'));
                    }
                    resolve(`/uploads/${newFile.filename}`);
                });
            }
        });
    });
};
export const FileUploadHelper = {
    multerUpload,
    deleteExistingImage,
    uploadProduct,
    // uploadToCloudinary,
    // destroyToCloudinary,
    // replaceImage,
    replaceImage,
};
