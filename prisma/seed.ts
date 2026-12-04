import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.js';

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  port: Number(process.env.DATABASE_PORT),
  database: process.env.DATABASE_DB,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.speedingTicket.createMany({
    data: [
      // ide 3-4 rekord: { licencePlate: '...', speed: ..., fine: ... }
      { licencePlate: 'ABC123', speed: 120, fine: 100 },
      { licencePlate: 'XYZ789', speed: 140, fine: 150 },
      { licencePlate: 'LMN456', speed: 130, fine: 120 }
    ],
  });
}

main().finally(() => prisma.$disconnect());