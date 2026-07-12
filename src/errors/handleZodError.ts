import { z } from 'zod';
import type { IGenericErrorResponse } from '../interfaces/common';
import type { IGenericErrorMessage } from '../interfaces/error';

const handleZodError = (error: z.ZodError): IGenericErrorResponse => {
  const errors: IGenericErrorMessage[] = error.issues.map(
    (issue: z.core.$ZodIssue) => {
      const lastKey = issue.path[issue.path.length - 1];
      return {
        path:
          typeof lastKey === 'symbol' ? lastKey.toString() : (lastKey ?? ''),
        message: issue?.message,
      };
    },
  );

  const statusCode = 400;

  return {
    statusCode,
    message: 'Validation Error',
    errorMessages: errors,
  };
};

export default handleZodError;
