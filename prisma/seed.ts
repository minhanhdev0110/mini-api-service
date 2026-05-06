import { PrismaClient, TaskStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      password,
    },
  });

  const existing = await prisma.task.count({ where: { userId: user.id } });
  if (existing === 0) {
    await prisma.task.createMany({
      data: [
        {
          userId: user.id,
          title: 'Welcome — try the task APIs',
          description: 'Use the JWT from POST /auth/login',
          status: TaskStatus.TODO,
        },
        {
          userId: user.id,
          title: 'Second seed task',
          status: TaskStatus.IN_PROGRESS,
        },
      ],
    });
  }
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
