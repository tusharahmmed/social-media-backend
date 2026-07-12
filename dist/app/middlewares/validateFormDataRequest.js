import { z } from 'zod';
const validateFormDataRequest = (schema) => async (req, res, next) => {
    // console.log('file', req.file);
    try {
        req.body = JSON.parse(req.body.data);
        await schema.parseAsync({
            body: req.body,
            file: req?.file,
            query: req.query,
            params: req.params,
            cookies: req.cookies,
        });
        return next();
    }
    catch (error) {
        next(error);
    }
};
export default validateFormDataRequest;
