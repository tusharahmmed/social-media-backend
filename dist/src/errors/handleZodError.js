import { z } from 'zod';
const handleZodError = (error) => {
    const errors = error.issues.map((issue) => {
        const lastKey = issue.path[issue.path.length - 1];
        return {
            path: typeof lastKey === 'symbol' ? lastKey.toString() : (lastKey ?? ''),
            message: issue?.message,
        };
    });
    const statusCode = 400;
    return {
        statusCode,
        message: 'Validation Error',
        errorMessages: errors,
    };
};
export default handleZodError;
