import express, {} from 'express';
import prisma from './shared/prisma';
const app = express();
app.get('/', async (req, res) => {
    const user = await prisma.user.findMany();
    res.send(user);
});
app.listen(3000);
