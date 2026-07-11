import express, { type Express, type Request, type Response } from 'express';
import prisma from './shared/prisma';

const app: Express = express();

app.get('/', async (req: Request, res: Response) => {
  const user = await prisma.user.findMany();
  res.send(user);
});

app.listen(3000);
