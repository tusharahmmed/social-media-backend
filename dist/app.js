import cors from 'cors';
import express, {} from 'express';
import httpStatus from 'http-status';
import globalErrorHandler from './app/middlewares/globalErrorHandler.js';
import cookieParser from 'cookie-parser';
import { applicationRoutes } from './app/routes/index.js';
const app = express();
app.use(cors({
    origin: 'https://buddy-script-media.netlify.app',
    credentials: true,
}));
app.use(cookieParser());
//parser
app.use(express.json());
app.use(express.urlencoded({ parameterLimit: 100000, limit: '50mb', extended: true }));
app.use(express.json());
app.use('/uploads', express.static('uploads'));
// root route
app.get('/', (req, res) => {
    res.send(':) server working successfully');
});
app.use('/api/v1', applicationRoutes);
//global error handler
app.use(globalErrorHandler);
//handle not found
app.use((req, res, next) => {
    res.status(httpStatus.NOT_FOUND).json({
        success: false,
        message: 'API Not Found',
        statusCode: httpStatus.NOT_FOUND,
        errorMessages: [
            {
                path: req.originalUrl,
                message: 'API Not Found',
            },
        ],
    });
    next();
});
export default app;
