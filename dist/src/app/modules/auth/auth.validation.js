import { z } from 'zod';
const signup = z.object({
    body: z.object({
        first_name: z.string({ message: 'first_name is required' }),
        last_name: z.string({ message: 'last_name is required' }),
        email: z
            .string({ message: 'Email is required' })
            .email({ message: 'Plese type a valid email' })
            .trim()
            .toLowerCase(),
        password: z
            .string({ message: 'Password is required' })
            .min(6, { message: 'Password should be at least 6 digit' })
            .trim(),
    }),
});
const signin = z.object({
    body: z.object({
        email: z
            .string({ message: 'email is required' })
            .email({ message: 'Plese type a valid email' })
            .trim()
            .toLowerCase(),
        password: z
            .string({ message: 'password is required' })
            .min(6, { message: 'Password should be at least 6 digit' })
            .trim(),
    }),
});
const refreshToken = z.object({
    cookies: z.object({
        refreshToken: z.string({ message: 'Refresh token is required' }),
    }),
});
export const AuthValidation = {
    signup,
    signin,
    refreshToken,
};
