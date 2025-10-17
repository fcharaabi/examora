import type { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { DataType, newDb } from 'pg-mem';
import fs from 'fs';
import path from 'path';
import { seed } from '../scripts/seed-data';

type PrismaClientConstructor = typeof import('@prisma/client').PrismaClient;
type PrismaClientArgs = ConstructorParameters<PrismaClientConstructor>;

let PrismaClientClass: PrismaClientConstructor | null = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-require-imports
  const prismaModule = require('@prisma/client') as { PrismaClient: PrismaClientConstructor };
  PrismaClientClass = prismaModule.PrismaClient;
} catch (error) {
  if (process.env.NODE_ENV !== 'production') {
    console.warn('Prisma client is not available. Continuing without database integration.', error);
  }
  PrismaClientClass = null;
}

type GlobalPrisma = {
  prisma?: PrismaClient | null;
  demoSeeded?: boolean;
};

const globalForPrisma = globalThis as unknown as GlobalPrisma;

const isDemo = process.env.DEMO_MODE === 'true';

function createDemoPrisma(): PrismaClient | null {
  const db = newDb({ autoCreateForeignKeyIndices: true });

  db.public.registerFunction({
    name: 'current_database',
    returns: DataType.text,
    implementation: () => 'examora_demo'
  });
  db.public.registerFunction({
    name: 'current_schema',
    returns: DataType.text,
    implementation: () => 'public'
  });
  db.public.registerFunction({
    name: 'version',
    returns: DataType.text,
    implementation: () => 'pg-mem'
  });
  db.public.registerFunction({
    name: 'inet_client_addr',
    returns: DataType.text,
    implementation: () => '127.0.0.1'
  });
  db.public.registerFunction({
    name: 'pg_get_userbyid',
    args: [DataType.integer],
    returns: DataType.text,
    implementation: () => 'postgres'
  });

  const migrationsDir = path.join(process.cwd(), 'prisma', 'migrations');
  if (fs.existsSync(migrationsDir)) {
    const migrationFolders = fs
      .readdirSync(migrationsDir)
      .filter((folder) => fs.existsSync(path.join(migrationsDir, folder, 'migration.sql')))
      .sort();

    for (const folder of migrationFolders) {
      const sql = fs.readFileSync(path.join(migrationsDir, folder, 'migration.sql'), 'utf-8');
      db.public.none(sql);
    }
  }

  const adapter = db.adapters.createPg();
  const prismaClient = instantiatePrismaWithHandling({ adapter: new PrismaPg(adapter) });
  if (!prismaClient) {
    return null;
  }

  if (!globalForPrisma.demoSeeded) {
    seed(prismaClient)
      .then(() => {
        globalForPrisma.demoSeeded = true;
      })
      .catch((seedError) => {
        console.error('Demo seed failed', seedError);
      });
  }

  return prismaClient;
}

function instantiatePrismaWithHandling(...args: PrismaClientArgs): PrismaClient | null {
  if (!PrismaClientClass) {
    return null;
  }
  try {
    return new PrismaClientClass(...args);
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('Unable to initialize Prisma client. Continuing without database.', error);
    }
    PrismaClientClass = null;
    return null;
  }
}

function createPrismaClient(): PrismaClient | null {
  if (isDemo) {
    return createDemoPrisma();
  }
  return instantiatePrismaWithHandling();
}

export const prisma: PrismaClient | null =
  (globalForPrisma.prisma ?? createPrismaClient()) ?? null;

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
