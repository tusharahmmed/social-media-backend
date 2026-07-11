import { PrismaClient } from '../generated/prisma/client';
import config from '../config';
import { PrismaPg } from '@prisma/adapter-pg';
const adapter = new PrismaPg({
    connectionString: config.database_url,
    //   ssl: { rejectUnauthorized: false },
});
const prisma = new PrismaClient({ adapter });
export default prisma;
