import bcrypt from 'bcrypt';
import httpStatus from 'http-status';
import config from '../../../config/index.js';
import ApiError from '../../../errors/ApiError.js';
import { jwtHelpers } from '../../../helpers/jwtHelpers.js';
import prisma from '../../../shared/prisma.js';
const signup = async (payload) => {
    // hash password
    if (payload?.password) {
        payload.password = await bcrypt.hash(payload.password, Number(config.bycrypt_salt_rounds));
    }
    const result = await prisma.user.create({ data: payload });
    // create token
    const accessToken = jwtHelpers.createToken({ id: result.id }, config.jwt.secret, config.jwt.expires_in);
    const refreshToken = jwtHelpers.createToken({ id: result.id }, config.jwt.refresh_secret, config.jwt.refresh_expires_in);
    return { accessToken, refreshToken };
};
const signin = async (payload) => {
    const { email, password } = payload;
    // find user
    const user = await prisma.user.findUnique({
        where: {
            email,
        },
    });
    if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, 'user not found!');
    }
    // match password
    const matchedResult = await bcrypt.compare(password, user.password);
    if (!matchedResult) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Password does not matched');
    }
    // create token
    const accessToken = jwtHelpers.createToken({ id: user.id }, config.jwt.secret, config.jwt.expires_in);
    const refreshToken = jwtHelpers.createToken({ id: user.id }, config.jwt.refresh_secret, config.jwt.refresh_expires_in);
    return { accessToken, refreshToken };
};
// refresh token service
const refreshToken = async (payload) => {
    const refreshToken = payload;
    let verifiedToken = null;
    // check invalid token
    try {
        verifiedToken = jwtHelpers.verifyToken(refreshToken, config.jwt.refresh_secret);
    }
    catch (err) {
        throw new ApiError(httpStatus.FORBIDDEN, 'Invalid refresh token');
    }
    // check user exist
    const { id } = verifiedToken;
    const verifiedUser = await prisma.user.findUnique({
        where: {
            id: id,
        },
    });
    if (!verifiedUser) {
        throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist');
    }
    // generate new accessToken
    const newAccessToken = jwtHelpers.createToken({
        id: verifiedUser.id,
    }, config.jwt.secret, config.jwt.expires_in);
    return {
        accessToken: newAccessToken,
    };
};
export const AuthService = {
    signup,
    signin,
    refreshToken,
};
