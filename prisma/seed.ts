import { ulid } from 'ulid';
import { PrismaClient } from '../src/generated/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const createTodoData = (title: string) => ({
  id: ulid(),
  title,
  completed: false,
  createdAt: new Date(),
  updatedAt: new Date(),
});

async function main() {
  const titles = ['Learn NestJS', 'Build a REST API', 'Write unit tests'];

  const todos = titles.map(createTodoData);
  await prisma.todo.createMany({ data: todos });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
