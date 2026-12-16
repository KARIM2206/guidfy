import { jest } from '@jest/globals';
import { ConflictException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../common/database/prisma.service';
import { JobsService } from './jobs.service';

describe('JobsService', () => {
  let service: JobsService;
  let prismaMock: {
    job: { findUnique: jest.Mock };
    jobApplication: { findUnique: jest.Mock; create: jest.Mock };
  };

  beforeEach(async () => {
    prismaMock = {
      job: { findUnique: jest.fn() },
      jobApplication: { findUnique: jest.fn(), create: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JobsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<JobsService>(JobsService);
  });

  it('prevents duplicate job application for same user and job', async () => {
    prismaMock.job.findUnique.mockResolvedValue({ id: 10, title: 'Backend Dev' });
    prismaMock.jobApplication.findUnique.mockResolvedValue({ id: 1 });

    await expect(
      service.apply(5, 10, { coverLetter: 'Hi' }),
    ).rejects.toThrow(ConflictException);
  });

  it('creates a new job application when user has not applied yet', async () => {
    prismaMock.job.findUnique.mockResolvedValue({ id: 10, title: 'Backend Dev' });
    prismaMock.jobApplication.findUnique.mockResolvedValue(null);
    prismaMock.jobApplication.create.mockResolvedValue({
      id: 42,
      jobId: 10,
      userId: 5,
    });

    const app = await service.apply(5, 10, { coverLetter: 'Interested' });
    expect(app.id).toBe(42);
  });
});
