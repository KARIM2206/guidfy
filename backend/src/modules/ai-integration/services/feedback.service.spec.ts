import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../../common/database/prisma.service';
import { FeedbackService } from './feedback.service';

describe('FeedbackService', () => {
  let service: FeedbackService;
  let prismaMock: {
    jobRecommendationFeedback: { count: jest.Mock; create: jest.Mock };
  };

  beforeEach(async () => {
    prismaMock = {
      jobRecommendationFeedback: { count: jest.fn(), create: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FeedbackService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<FeedbackService>(FeedbackService);
  });

  it('computes positive feedback rate accurately', async () => {
    prismaMock.jobRecommendationFeedback.count
      .mockResolvedValueOnce(20)
      .mockResolvedValueOnce(5);

    const summary = await service.getSummary();
    expect(summary).toEqual({
      totalFeedbacks: 20,
      positiveFeedbacks: 5,
      positiveRate: 25,
    });
  });
});
