import { Server } from 'http';
import app from './app.js';
import config from './config/index.js';
async function bootstrap() {
    const server = app.listen(config.port, () => {
        // logger.info(`Server running on port ${config.port}`);
        console.log(`Server running on port ${config.port}`);
    });
    const exitHandler = () => {
        if (server) {
            server.close(() => {
                // logger.info('Server closed');
                console.log('Server closed');
            });
        }
        process.exit(1);
    };
    const unexpectedErrorHandler = (error) => {
        // errorlogger.error(error);
        console.log(error);
        exitHandler();
    };
    process.on('uncaughtException', unexpectedErrorHandler);
    process.on('unhandledRejection', unexpectedErrorHandler);
    process.on('SIGTERM', () => {
        // logger.info('SIGTERM received');
        console.log('SIGTERM received');
        if (server) {
            server.close();
        }
    });
}
bootstrap();
