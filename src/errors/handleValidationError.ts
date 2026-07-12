import { Prisma } from '../generated/prisma/client';
import type { IGenericErrorResponse } from '../interfaces/common';
import type { IGenericErrorMessage } from '../interfaces/error';

const handleValidationError = (
  error: Prisma.PrismaClientValidationError,
): IGenericErrorResponse => {
  const errors: IGenericErrorMessage[] = [
    {
      path: '',
      message: error.message,
    },
  ];

  const statusCode = 400;
  return {
    statusCode,
    message: 'Validation Error',
    errorMessages: errors,
  };
};

export default handleValidationError;
