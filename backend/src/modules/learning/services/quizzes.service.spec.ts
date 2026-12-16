import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../../common/database/prisma.service';
import { QuizzesService } from './quizzes.service';

describe('QuizzesService', () => {
  let service: QuizzesService;
  let prismaMock: {
    quiz: { findUnique: jest.Mock };
    quizAttempt: { create: jest.Mock };
  };

  beforeEach(async () => {
    prismaMock = {
      quiz: { findUnique: jest.fn() },
      quizAttempt: { create: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        QuizzesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<QuizzesService>(QuizzesService);
  });

  it('auto-grades a quiz attempt and records pass/fail status', async () => {
    prismaMock.quiz.findUnique.mockResolvedValue({
      id: 1,
      passingScore: 50,
      questions: [
        {
          id: 10,
          options: [
            { id: 100, isCorrect: true },
            { id: 101, isCorrect: false },
          ],
        },
        {
          id: 11,
          options: [
            { id: 110, isCorrect: false },
            { id: 111, isCorrect: true },
          ],
        },
      ],
    });
    prismaMock.quizAttempt.create.mockImplementation(({ data }: any) =>
      Promise.resolve({ id: 99, ...data }),
    );

    const attempt = await service.submitAttempt(5, 1, {
      answers: [
        { questionId: 10, optionId: 100 },
        { questionId: 11, optionId: 110 },
      ],
    });

    expect(attempt.score).toBe(50);
    expect(attempt.passed).toBe(true);
  });
});
