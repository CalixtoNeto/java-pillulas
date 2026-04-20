import { PrismaClient } from '@prisma/client';

const prisma: PrismaClient = new PrismaClient();

function buildLessons(): Array<{ title: string; category: string; level: string; explanation: string; codeSnippet: string; correctAnswer: string }> {
  const categories: string[] = ['Fundamentos', 'Performance', 'Concorrência', 'Exceptions'];
  const lessons: Array<{ title: string; category: string; level: string; explanation: string; codeSnippet: string; correctAnswer: string }> = [];

  for (let index = 1; index <= 30; index += 1) {
    const category: string = categories[(index - 1) % categories.length] as string;
    lessons.push({
      title: `Pílula ${index} - ${category}`,
      category,
      level: index <= 10 ? 'Iniciante' : index <= 20 ? 'Intermediário' : 'Avançado',
      explanation: `Explicação prática da lição ${index} para cenário backend real.`,
      codeSnippet: `public class Lesson${index} {}`,
      correctAnswer: `Resposta esperada da lição ${index}`,
    });
  }

  return lessons;
}

async function main(): Promise<void> {
  await prisma.lesson.createMany({ data: buildLessons() });
  await prisma.badge.createMany({
    data: [
      { name: 'Java Scout', description: 'Concluiu 5 lições.' },
      { name: 'Performance Ninja', description: 'Acertou 3 lições de performance seguidas.' },
      { name: 'Exception Hero', description: 'Dominou tratamento de exceções.' },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error: unknown) => {
    process.stderr.write(`${String(error)}\n`);
    await prisma.$disconnect();
    process.exit(1);
  });
