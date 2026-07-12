/* eslint-disable @typescript-eslint/no-explicit-any */
import { Prisma } from '../generated/prisma/client.js';
const handleClientError = (error) => {
    let errors = [];
    let message = '';
    if (error.code === 'P2025') {
        message = error?.meta?.cause || 'Record not found!';
        errors = [{ path: '', message: message }];
    }
    else if (error?.code === 'P2002') {
        // unique constraint failed
        message = 'unique constraint failed!';
        const { target } = error?.meta || {};
        if (target?.length > 0) {
            errors = target?.map((item) => {
                return { path: item, message: `${item} is already exist!` };
            });
        }
    }
    else if (error.code === 'P2003') {
        if (error.message.includes('delete()` invocation:')) {
            message = 'delete failed!';
            errors = [{ path: '', message: message }];
        }
        if (error.message.includes('Foreign key constraint violated')) {
            message = 'Foreign key constraint violated.';
            errors = [
                {
                    path: error?.meta?.modelName,
                    message: error?.meta?.field_name,
                },
            ];
        }
    }
    const statusCode = 400;
    return {
        statusCode,
        message,
        errorMessages: errors,
    };
};
export default handleClientError;
