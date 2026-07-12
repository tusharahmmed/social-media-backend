import config from '../../config/index.js';
import ApiError from '../../errors/ApiError.js';
import handleValidationError from '../../errors/handleValidationError.js';
import { Prisma } from '../../generated/prisma/client.js';
import httpStatus from 'http-status';
import jwt from 'jsonwebtoken';
import { ZodError } from 'zod';
import handleClientError from '../../errors/handleClientError.js';
import handleZodError from '../../errors/handleZodError.js';
const globalErrorHandler = (error, req, res, next) => {
    // config.env === 'development'
    //   ? console.log(`🐱‍🏍 globalErrorHandler ~~`, { error })
    //   : errorlogger.error(`🐱‍🏍 globalErrorHandler ~~`, error);
    config.env === 'development'
        ? console.log(`🐱‍🏍 globalErrorHandler ~~`, { error })
        : console.log(`🐱‍🏍 globalErrorHandler ~~`, error);
    let statusCode = 500;
    let message = 'Something went wrong !';
    let errorMessages = [];
    if (error instanceof Prisma.PrismaClientValidationError) {
        const simplifiedError = handleValidationError(error);
        statusCode = simplifiedError.statusCode;
        message = simplifiedError.message;
        errorMessages = simplifiedError.errorMessages;
    }
    else if (error instanceof ZodError) {
        const simplifiedError = handleZodError(error);
        statusCode = simplifiedError.statusCode;
        message = simplifiedError.message;
        errorMessages = simplifiedError.errorMessages;
    }
    else if (error instanceof Prisma.PrismaClientKnownRequestError) {
        const simplifiedError = handleClientError(error);
        statusCode = simplifiedError.statusCode;
        message = simplifiedError.message;
        errorMessages = simplifiedError.errorMessages;
    }
    else if (error instanceof jwt.TokenExpiredError) {
        statusCode = httpStatus.UNAUTHORIZED;
        message = 'Access Token Expired';
        errorMessages = error?.message
            ? [
                {
                    path: '',
                    message: error?.message,
                },
            ]
            : [];
    }
    else if (error instanceof ApiError) {
        statusCode = error?.statusCode;
        message = error.message;
        errorMessages = error?.message
            ? [
                {
                    path: '',
                    message: error?.message,
                },
            ]
            : [];
    }
    else if (error instanceof Error) {
        message = error?.message;
        errorMessages = error?.message
            ? [
                {
                    path: '',
                    message: error?.message,
                },
            ]
            : [];
    }
    res.status(statusCode).json({
        success: false,
        message,
        errorMessages,
        stack: config.env !== 'production' ? error?.stack : undefined,
    });
};
export default globalErrorHandler;
