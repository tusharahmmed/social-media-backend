import httpStatus from 'http-status';
import config from '../../config/index.js';
import ApiError from '../../errors/ApiError.js';
import { jwtHelpers } from '../../helpers/jwtHelpers.js';
const auth = (...requiredRoles) => async (req, res, next) => {
    try {
        //get authorization token
        const token = req.headers.authorization?.split(' ')[1];
        // console.log('from auth', token);
        if (!token) {
            throw new ApiError(httpStatus.FORBIDDEN, 'Forbidden');
        }
        // verify token
        let verifiedUser = null;
        verifiedUser = jwtHelpers.verifyToken(token, config.jwt.secret);
        req.user = verifiedUser; // userid
        // role diye guard korar jnno
        // if (requiredRoles.length && !requiredRoles.includes(verifiedUser.role)) {
        //   throw new ApiError(httpStatus.FORBIDDEN, 'Forbidden');
        // }
        next();
    }
    catch (error) {
        next(error);
    }
};
export default auth;
