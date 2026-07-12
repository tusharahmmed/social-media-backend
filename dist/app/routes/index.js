import express from 'express';
import { AuthRoutes } from '../modules/auth/auth.route.js';
const router = express.Router();
const moduleRoutes = [
    {
        path: '/auth',
        route: AuthRoutes,
    },
];
moduleRoutes.forEach(module => router.use(module.path, module.route));
export const applicationRoutes = router;
