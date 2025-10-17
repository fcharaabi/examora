import { PrismaClient } from '@prisma/client';
import { seed } from './seed-data';

const prisma = new PrismaClient();

seed(prisma)
  .then(() => {
    console.log('Database seeded with demo data.');
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
